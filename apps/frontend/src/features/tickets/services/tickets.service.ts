import { apiClient } from '@/lib/axios';

export const ticketsService = {
  healthCheck: () => apiClient.get('/health'),
};
