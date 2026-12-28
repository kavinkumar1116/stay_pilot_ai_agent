import { apiClient } from '@/lib/axios';

export const tenantsService = {
  healthCheck: () => apiClient.get('/health'),
};
