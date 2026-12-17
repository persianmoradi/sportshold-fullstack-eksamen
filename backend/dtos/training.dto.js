import { z } from "zod";

const isoLocal = z.iso.datetime({ local: true });

const baseTrainingSchema = z.object({
  team_id: z.number().int().positive(),
  facility_id: z.number().int().positive(),
  starts_at: isoLocal,
  ends_at: isoLocal,
});

export const createTrainingSchema = baseTrainingSchema.refine(
  (data) => Date.parse(data.ends_at) > Date.parse(data.starts_at),
  { message: "ends_at skal være efter starts_at", path: ["ends_at"] }
);

export const updateTrainingSchema = createTrainingSchema;

export function toTrainingResponse(row) {
  return {
    id: row.id,
    team_id: row.team_id,
    facility_id: row.facility_id,
    starts_at: row.starts_at,
    ends_at: row.ends_at,
  };
}