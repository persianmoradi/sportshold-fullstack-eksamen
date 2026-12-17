import { z } from "zod";

export const createCoachSchema = z.object({
  sports_id: z.number().int().positive(),
  name: z.string().trim().min(1).max(50),
});

export const updateCoachSchema = createCoachSchema;

export function toCoachResponse(row) {
  return {
    id: row.id,
    sports_id: row.sports_id,
    name: row.name,
  };
}