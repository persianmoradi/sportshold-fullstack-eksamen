import * as sportRepository from '../repositories/sport.repository.js';
import HTTPError from '../errorhandling/HTTPError.js';
import { createSportSchema, updateSportSchema } from '../dtos/sport.dto.js';

export async function getSports(req, res) {
  const sports = await sportRepository.getSports();
  res.status(200).json(sports);
}

export async function getSportByID(req, res) {
  const sport = await sportRepository.getSportByID(req.params.id);
  if (!sport) {
    throw new HTTPError(404, 'Sport not found');
  }
  res.status(200).json(sport);
}

export async function createSport(req, res) {
  const sportData = createSportSchema.parse(req.body);

  const sport = await sportRepository.createSport(sportData);
  res.status(201).json(sport);
}

export async function updateSport(req, res) {
  const sportData = updateSportSchema.parse(req.body);

  if (!(await sportRepository.getSportByID(req.params.id))) {
    throw new HTTPError(404, 'Sport not found');
  }

  const sport = await sportRepository.updateSport(req.params.id, sportData);
  res.status(200).json(sport);
}

export async function deleteSport(req, res) {
  const deleted = await sportRepository.deleteSport(req.params.id);
  if (!deleted) {
    throw new HTTPError(404, 'Sport not found');
  }
  res.status(200).send({ message: 'Sport deleted' });
}