import { apiClient } from '@/lib/axios';

export const reportsService = {
  healthCheck: () => apiClient.get('/health'),
};
