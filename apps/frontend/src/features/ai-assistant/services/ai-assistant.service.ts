import { apiClient } from '@/lib/axios';

export const aiAssistantService = {
  healthCheck: () => apiClient.get('/health'),
};
