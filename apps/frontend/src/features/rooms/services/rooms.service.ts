import { apiClient } from '@/lib/axios';

export const roomsService = {
  healthCheck: () => apiClient.get('/health'),
};
