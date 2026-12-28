import { apiClient } from '@/lib/axios';

export const dashboardService = {
  healthCheck: () => apiClient.get('/health'),
};
