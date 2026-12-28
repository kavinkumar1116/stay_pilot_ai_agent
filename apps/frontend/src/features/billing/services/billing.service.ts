import { apiClient } from '@/lib/axios';

export const billingService = {
  healthCheck: () => apiClient.get('/health'),
};
