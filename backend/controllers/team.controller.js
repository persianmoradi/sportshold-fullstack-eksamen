import * as teamRepository from '../repositories/team.repository.js';
import * as memberRepository from '../repositories/member.repository.js';
import * as sportRepository from '../repositories/sport.repository.js';
import * as coachRepository from '../repositories/coach.repository.js';
import * as trainingRepository from '../repositories/training.repository.js';
import { checkMemberFitsTeam } from '../rules/memberRules.js';
import { createTeamSchema, updateTeamSchema, toTeamResponse } from '../dtos/team.dto.js';
import HTTPError from '../errorhandling/HTTPError.js';

async function checkTeamReferences(data, teamId) {
  if (!(await sportRepository.getSportByID(data.sports_id))) {
    throw new HTTPError(404, 'Sport not found');
  }

  const coach = await coachRepository.getCoachByID(data.coach_id);
  if (!coach) {
    throw new HTTPError(404, 'Coach not found');
  }
  if (coach.sports_id !== data.sports_id) {
    throw new HTTPError(409, 'Coach does not belong to the team sport');
  }

  // member_ids is optional: if it is not sent, the team keeps its members
  let memberIds = data.member_ids;
  if (memberIds === undefined) {
    memberIds = await teamRepository.getTeamMemberIDs(teamId);
  }

  if (memberIds.length > data.max_members) {
    throw new HTTPError(400, 'Too many members for this team');
  }

  for (const memberId of memberIds) {
    const member = await memberRepository.getMemberByID(memberId);
    if (!member) {
      throw new HTTPError(404, `Member ${memberId} not found`);
    }
    checkMemberFitsTeam(member, data);
  }
}

export async function getTeams(req, res) {
  const teams = await teamRepository.getTeams();
  const result = await Promise.all(
    teams.map(async (team) => {
      const memberIds = await teamRepository.getTeamMemberIDs(team.id);
      return toTeamResponse(team, memberIds);
    })
  );
  res.status(200).json(result);
}

export async function getTeamByID(req, res) {
  const team = await teamRepository.getTeamByID(req.params.id);
  if (!team) {
    throw new HTTPError(404, 'Team not found');
  }
  const memberIds = await teamRepository.getTeamMemberIDs(team.id);
  res.status(200).json(toTeamResponse(team, memberIds));
}

export async function createTeam(req, res) {
  const teamData = createTeamSchema.parse(req.body);
  const memberIds = teamData.member_ids || [];

  await checkTeamReferences(teamData, null);

  const team = await teamRepository.createTeam(teamData);
  try {
    await teamRepository.setTeamMembers(team.id, memberIds);
  } catch (err) {
    await teamRepository.deleteTeam(team.id);
    throw err;
  }

  res.status(201).json(toTeamResponse(team, memberIds));
}

export async function updateTeam(req, res) {
  const teamData = updateTeamSchema.parse(req.body);

  const existing = await teamRepository.getTeamByID(req.params.id);
  if (!existing) {
    throw new HTTPError(404, 'Team not found');
  }

  await checkTeamReferences(teamData, existing.id);

  if (
    teamData.coach_id !== existing.coach_id &&
    (await trainingRepository.coachIsBusy(teamData.coach_id, existing.id))
  ) {
    throw new HTTPError(409, 'Coach is already booked when this team trains');
  }

  const team = await teamRepository.updateTeam(req.params.id, teamData);
  if (teamData.member_ids !== undefined) {
    await teamRepository.setTeamMembers(team.id, teamData.member_ids);
  }

  const memberIds = await teamRepository.getTeamMemberIDs(team.id);
  res.status(200).json(toTeamResponse(team, memberIds));
}

export async function deleteTeam(req, res) {
  const deleted = await teamRepository.deleteTeam(req.params.id);
  if (!deleted) {
    throw new HTTPError(404, 'Team not found');
  }
  res.status(200).send({ message: 'Team deleted' });
}