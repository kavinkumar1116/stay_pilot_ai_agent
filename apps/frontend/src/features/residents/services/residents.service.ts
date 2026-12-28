import { apiClient } from '@/lib/axios';

export const residentsService = {
  healthCheck: () => apiClient.get('/health'),
};
