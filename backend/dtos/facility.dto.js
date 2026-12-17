import { z } from "zod";

const facilityTypes = ["field", "hall", "pool", "court"];

export const createFacilitySchema = z.object({
  name: z.string().trim().min(1).max(50),
  type: z.enum(facilityTypes),
});

export const updateFacilitySchema = createFacilitySchema;

export function toFacilityResponse(row) {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
  };
}