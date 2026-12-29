import { getEnv } from '@staypilot/shared-utils';

export interface ServiceRouteConfig {
  prefix: string;
  target: string;
  requireAuth: boolean;
  stripPrefix: boolean;
}

const AUTH_URL = getEnv('AUTH_SERVICE_URL', 'http://localhost:4001');
const PROPERTY_URL = getEnv('PROPERTY_SERVICE_URL', 'http://localhost:4002');
const RESIDENT_URL = getEnv('RESIDENT_SERVICE_URL', 'http://localhost:4003');
const BILLING_URL = getEnv('BILLING_SERVICE_URL', 'http://localhost:4004');

export const SERVICE_ROUTES: ServiceRouteConfig[] = [
  // Auth service: public auth endpoints vs protected auth/tenant/staff endpoints
  { prefix: '/api/v1/auth', target: AUTH_URL, requireAuth: false, stripPrefix: true },

  // Property service
  { prefix: '/api/v1/properties', target: PROPERTY_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/floors', target: PROPERTY_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/room-types', target: PROPERTY_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/amenities', target: PROPERTY_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/rooms', target: PROPERTY_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/beds', target: PROPERTY_URL, requireAuth: true, stripPrefix: false },

  // Resident rent endpoints (owned by billing-service, must precede /api/v1/residents)
  { prefix: '/api/v1/residents/:id/rent', target: BILLING_URL, requireAuth: true, stripPrefix: false },

  // Resident service
  { prefix: '/api/v1/residents', target: RESIDENT_URL, requireAuth: true, stripPrefix: false },

  // Billing service
  { prefix: '/api/v1/rent-types', target: BILLING_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/payment-modes', target: BILLING_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/rent-configurations', target: BILLING_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/rent', target: BILLING_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/invoices', target: BILLING_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/payments', target: BILLING_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/deposits', target: BILLING_URL, requireAuth: true, stripPrefix: false },
  { prefix: '/api/v1/dashboard', target: BILLING_URL, requireAuth: true, stripPrefix: false },
];
