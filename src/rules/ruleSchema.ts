import { z } from "zod";

export const RuleSchema = z.object({
  id: z.string(),
  description: z.string(),
  match: z.object({
    fileIncludes: z.string(),
    event: z.string(),
  }),
});

export type Rule = z.infer<typeof RuleSchema>;
