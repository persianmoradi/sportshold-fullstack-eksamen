import { z } from "zod";

export const createSportSchema = z.object({
  name: z.string().trim().min(1).max(50),
});

export const updateSportSchema = createSportSchema;

export function toSportResponse(row) {
  return {
    id: row.id,
    name: row.name,
  };
}