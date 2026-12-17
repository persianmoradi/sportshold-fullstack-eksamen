import * as coachRepository from "../repositories/coach.repository.js";
import * as sportRepository from "../repositories/sport.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";
import { createCoachSchema, updateCoachSchema } from "../dtos/coach.dto.js";

export async function getCoaches(req, res) {
  const coaches = await coachRepository.getCoaches();
  res.status(200).json(coaches);
}

export async function getCoachByID(req, res) {
  const coach = await coachRepository.getCoachByID(req.params.id);
  if (!coach) {
    throw new HTTPError(404, "Coach not found");
  }
  res.status(200).json(coach);
}

export async function createCoach(req, res) {
  const coachData = createCoachSchema.parse(req.body);

  if (!(await sportRepository.getSportByID(coachData.sports_id))) {
    throw new HTTPError(404, "Sport not found");
  }

  const coach = await coachRepository.createCoach(coachData);
  res.status(201).json(coach);
}

export async function updateCoach(req, res) {
  const coachData = updateCoachSchema.parse(req.body);

  const existing = await coachRepository.getCoachByID(req.params.id);
  if (!existing) {
    throw new HTTPError(404, "Coach not found");
  }

  if (!(await sportRepository.getSportByID(coachData.sports_id))) {
    throw new HTTPError(404, "Sport not found");
  }

  if (
    coachData.sports_id !== existing.sports_id &&
    (await coachRepository.coachLeadsTeam(req.params.id))
  ) {
    throw new HTTPError(409, "Coach leads a team and cannot change sport");
  }

  const coach = await coachRepository.updateCoach(req.params.id, coachData);
  res.status(200).json(coach);
}

export async function deleteCoach(req, res) {
  const deleted = await coachRepository.deleteCoach(req.params.id);
  if (!deleted) {
    throw new HTTPError(404, "Coach not found");
  }
  res.status(200).send({ message: "Coach deleted" });
}