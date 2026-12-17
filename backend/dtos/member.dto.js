import { z } from "zod";

const genders = ["male", "female"];

const memberFields = z.object({
  name: z.string().trim().min(1).max(50),
  email: z.email(),
  birth_date: z.iso.date(),
  gender: z.enum(genders),
});

// the sport of a new member comes from the team
export const createMemberSchema = memberFields.extend({
  team_id: z.number().int().positive(),
});

export const updateMemberSchema = memberFields;