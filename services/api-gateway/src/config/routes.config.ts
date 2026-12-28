import { getEnv } from '@staypilot/shared-utils';

export interface ServiceRouteConfig {
  prefix: string;
  target: string;
  requireAuth: boolean;
}

export const SERVICE_ROUTES: ServiceRouteConfig[] = [
  { prefix: '/api/v1/auth', target: getEnv('AUTH_SERVICE_URL', 'http://localhost:4001'), requireAuth: false },
  { prefix: '/api/v1/properties', target: getEnv('PROPERTY_SERVICE_URL', 'http://localhost:4002'), requireAuth: true },
  { prefix: '/api/v1/residents', target: getEnv('RESIDENT_SERVICE_URL', 'http://localhost:4003'), requireAuth: true },
  { prefix: '/api/v1/billing', target: getEnv('BILLING_SERVICE_URL', 'http://localhost:4004'), requireAuth: true },
  { prefix: '/api/v1/tickets', target: getEnv('TICKET_SERVICE_URL', 'http://localhost:4005'), requireAuth: true },
  { prefix: '/api/v1/notifications', target: getEnv('NOTIFICATION_SERVICE_URL', 'http://localhost:4006'), requireAuth: true },
  { prefix: '/api/v1/ai', target: getEnv('AI_AGENT_SERVICE_URL', 'http://localhost:4007'), requireAuth: true },
  { prefix: '/api/v1/documents', target: getEnv('DOCUMENT_SERVICE_URL', 'http://localhost:4008'), requireAuth: true },
];
