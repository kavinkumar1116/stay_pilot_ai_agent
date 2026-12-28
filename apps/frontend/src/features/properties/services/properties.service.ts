import { apiClient } from '@/lib/axios';

export const propertiesService = {
  healthCheck: () => apiClient.get('/health'),
};
