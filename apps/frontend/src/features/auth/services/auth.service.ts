import { apiClient } from '@/lib/axios';

export const authService = {
  healthCheck: () => apiClient.get('/health'),
};
