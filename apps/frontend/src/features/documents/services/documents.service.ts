import { apiClient } from '@/lib/axios';

export const documentsService = {
  healthCheck: () => apiClient.get('/health'),
};
