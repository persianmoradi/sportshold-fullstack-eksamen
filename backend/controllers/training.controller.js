import * as trainingRepository from "../repositories/training.repository.js";
import * as teamRepository from "../repositories/team.repository.js";
import * as facilityRepository from "../repositories/facility.repository.js";
import { createTrainingSchema, updateTrainingSchema, toTrainingResponse } from "../dtos/training.dto.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getTrainings(req, res) {
  const trainings = await trainingRepository.getTrainings();
  res.status(200).json(trainings.map(toTrainingResponse));
}

export async function getTrainingByID(req, res) {
  const training = await trainingRepository.getTrainingByID(req.params.id);
  if (!training) {
    throw new HTTPError(404, "Training not found");
  }
  res.status(200).json(toTrainingResponse(training));
}

export async function createTraining(req, res) {
  const trainingData = createTrainingSchema.parse(req.body);

  if (!(await teamRepository.getTeamByID(trainingData.team_id))) {
    throw new HTTPError(404, "Team not found");
  }

  if (!(await facilityRepository.getFacilityByID(trainingData.facility_id))) {
    throw new HTTPError(404, "Facility not found");
  }

  if (await trainingRepository.findDoubleBooking(trainingData)) {
    throw new HTTPError(409, "Facility, team or coach is already booked at that time");
  }

  const training = await trainingRepository.createTraining(trainingData);
  res.status(201).json(toTrainingResponse(training));
}

export async function updateTraining(req, res) {
  const trainingData = updateTrainingSchema.parse(req.body);
  const existingTraining = await trainingRepository.getTrainingByID(req.params.id);

  if (!existingTraining) {
    throw new HTTPError(404, "Training not found");
  }

  if (!(await teamRepository.getTeamByID(trainingData.team_id))) {
    throw new HTTPError(404, "Team not found");
  }

  if (!(await facilityRepository.getFacilityByID(trainingData.facility_id))) {
    throw new HTTPError(404, "Facility not found");
  }

  if (await trainingRepository.findDoubleBooking(trainingData, existingTraining.id)) {
    throw new HTTPError(409, "Facility, team or coach is already booked at that time");
  }

  const updatedTraining = await trainingRepository.updateTraining(req.params.id, trainingData);
  res.status(200).json(toTrainingResponse(updatedTraining));
}

export async function deleteTraining(req, res) {
  const deleted = await trainingRepository.deleteTraining(req.params.id);
  if (!deleted) {
    throw new HTTPError(404, "Training not found");
  }
  res.status(200).send({ message: "Training deleted" });
}
