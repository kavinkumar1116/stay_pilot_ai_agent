import { apiClient } from '@/lib/axios';

export const bedsService = {
  healthCheck: () => apiClient.get('/health'),
};
