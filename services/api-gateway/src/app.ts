import crypto from 'node:crypto';
import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { healthRouter } from './routes/health.routes.js';
import { errorHandler } from './middleware/error.middleware.js';
import { authenticateAuthRoute, authenticateGateway } from './middleware/auth.middleware.js';
import { SERVICE_ROUTES } from './config/routes.config.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';

export function createApp(): Express {
  const app = express();
  const allowedOrigins = new Set([env.corsOrigin, 'http://localhost:3000', 'http://127.0.0.1:3000']);

  app.use(helmet());
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.has(origin)) {
          callback(null, true);
        } else {
          callback(null, false);
        }
      },
      credentials: true,
    }),
  );
  app.use(cookieParser());
  app.use((req, res, next) => {
    const requestId = (req.headers['x-request-id'] as string) || crypto.randomUUID();
    req.headers['x-request-id'] = requestId;
    res.setHeader('x-request-id', requestId);
    logger.info({ requestId, method: req.method, path: req.originalUrl }, 'Incoming request');
    next();
  });

  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 500,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );

  app.use(healthRouter);

  app.get('/api/docs', (_req, res) => {
    res.json({
      openapi: '3.0.3',
      info: { title: 'StayPilot AI MVP API Gateway', version: '1.0.0' },
      routes: SERVICE_ROUTES.map((r) => ({ prefix: r.prefix, requireAuth: r.requireAuth })),
    });
  });

  for (const route of SERVICE_ROUTES) {
    const proxy = createProxyMiddleware({
      target: route.target,
      changeOrigin: true,
      pathRewrite: route.stripPrefix
        ? { [`^${route.prefix}`]: '' }
        : (_path, req) => (req as express.Request).originalUrl,
      on: {
        proxyRes: (proxyRes) => {
          delete proxyRes.headers['access-control-allow-origin'];
          delete proxyRes.headers['access-control-allow-credentials'];
          delete proxyRes.headers['access-control-allow-methods'];
          delete proxyRes.headers['access-control-allow-headers'];
        },
      },
    });

    if (route.prefix === '/api/v1/auth') {
      app.use(route.prefix, authenticateAuthRoute, proxy);
    } else if (route.requireAuth) {
      app.use(route.prefix, authenticateGateway, proxy);
    } else {
      app.use(route.prefix, proxy);
    }
  }

  app.use(express.json({ limit: '2mb' }));
  app.use(errorHandler);
  return app;
}
