import { apiClient } from '@/lib/axios';

export const rolesService = {
  healthCheck: () => apiClient.get('/health'),
};
