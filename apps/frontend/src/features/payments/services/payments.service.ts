import { apiClient } from '@/lib/axios';

export const paymentsService = {
  healthCheck: () => apiClient.get('/health'),
};
