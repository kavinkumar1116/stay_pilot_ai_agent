import { apiClient } from '@/lib/axios';

export const notificationsService = {
  healthCheck: () => apiClient.get('/health'),
};
