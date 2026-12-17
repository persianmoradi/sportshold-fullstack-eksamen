import { z } from "zod";

const teamGenders = ["mixed", "male", "female"];
const ageGroups = ["U10", "U12", "U14", "U16", "U18", "Senior", "Veteran"];

export const createTeamSchema = z.object({
  name: z.string().trim().min(1).max(50),
  sports_id: z.number().int().positive(),
  coach_id: z.number().int().positive(),
  gender: z.enum(teamGenders),
  age_group: z.enum(ageGroups),
  max_members: z.number().int().positive(),
  member_ids: z
  .array(z.number().int().positive())
  .refine((ids) => new Set(ids).size === ids.length, {
    message: "Samme medlem må kun står én gang",
  })
  .optional(),
});

export const updateTeamSchema = createTeamSchema;

export function toTeamResponse(row, memberIds = []) {
  return {
    id: row.id,
    name: row.name,
    sports_id: row.sports_id,
    coach_id: row.coach_id,
    gender: row.gender,
    age_group: row.age_group,
    max_members: row.max_members,
    member_ids: memberIds,
  };
}