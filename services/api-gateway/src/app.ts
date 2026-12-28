import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { healthRouter } from './routes/health.routes.js';
import { errorHandler } from './middleware/error.middleware.js';
import { authenticateGateway } from './middleware/auth.middleware.js';
import { SERVICE_ROUTES } from './config/routes.config.js';

export function createApp(): Express {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 300,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );

  app.use(healthRouter);

  app.get('/api/docs', (_req, res) => {
    res.json({
      openapi: '3.0.3',
      info: { title: 'StayPilot AI API Gateway', version: '0.1.0' },
      routes: SERVICE_ROUTES.map((r) => ({ prefix: r.prefix, requireAuth: r.requireAuth })),
    });
  });

  for (const route of SERVICE_ROUTES) {
    const proxy = createProxyMiddleware({
      target: route.target,
      changeOrigin: true,
      pathRewrite: { [`^${route.prefix}`]: '' },
    });

    if (route.requireAuth) {
      app.use(route.prefix, authenticateGateway, proxy);
    } else {
      app.use(route.prefix, proxy);
    }
  }

  app.use(express.json({ limit: '2mb' }));
  app.use(errorHandler);
  return app;
}
