import { z } from "zod/v4";

export const errorResponse = z.object({
  data: z.null(),
  error: z.object({
    message: z.string(),
    issues: z.array(z.any()).optional()
  })
});