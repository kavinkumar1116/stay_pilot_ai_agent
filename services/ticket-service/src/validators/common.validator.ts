import { z } from 'zod';

export const tenantIdParamSchema = z.object({
  tenantId: z.string().uuid(),
});
