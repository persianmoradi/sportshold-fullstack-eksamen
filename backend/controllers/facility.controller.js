import * as facilityRepository from '../repositories/facility.repository.js';
import HTTPError from '../errorhandling/HTTPError.js';
import { createFacilitySchema, updateFacilitySchema } from '../dtos/facility.dto.js';

export async function getFacilities(req, res) {
  const facilities = await facilityRepository.getFacilities();
  res.status(200).json(facilities);
}

export async function getFacilityByID(req, res){
    const facility = await facilityRepository.getFacilityByID(req.params.id);
    if (!facility) {
        throw new HTTPError(404, 'Facility not found');
    }
    res.status(200).json(facility);
}

export async function createFacility(req, res) {
    const facilityData = createFacilitySchema.parse(req.body);

    const facility = await facilityRepository.createFacility(facilityData);
    res.status(201).json(facility);
}

export async function updateFacility(req, res) {
    const facilityData = updateFacilitySchema.parse(req.body);

    if (!(await facilityRepository.getFacilityByID(req.params.id))) {
        throw new HTTPError(404, 'Facility not found');
    }

    const facility = await facilityRepository.updateFacility(req.params.id, facilityData);
    res.status(200).json(facility);
}

export async function deleteFacility(req, res) {
    const deleted = await facilityRepository.deleteFacility(req.params.id);
    if (!deleted) {
        throw new HTTPError(404, 'Facility not found');
    }
    res.status(200).send({ message: 'Facility deleted' });
}