import { apiClient } from '@/lib/axios';

export const settingsService = {
  healthCheck: () => apiClient.get('/health'),
};
