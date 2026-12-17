import * as memberRepository from '../repositories/member.repository.js';
import * as teamRepository from '../repositories/team.repository.js';
import HTTPError from '../errorhandling/HTTPError.js';
import { checkMemberFitsTeam } from '../rules/memberRules.js';
import { createMemberSchema, updateMemberSchema } from '../dtos/member.dto.js';

export async function getMembers(req, res) {
  const members = await memberRepository.getMembers();
  res.status(200).json(members);
}

export async function getMemberByID(req, res) {
  const member = await memberRepository.getMemberByID(req.params.id);
  if (!member) {
    throw new HTTPError(404, 'Member not found');
  }
  res.status(200).json(member);
}

export async function createMember(req, res) {
  const memberData = createMemberSchema.parse(req.body);

  const team = await teamRepository.getTeamByID(memberData.team_id);
  if (!team) {
    throw new HTTPError(404, 'Team not found');
  }
  const memberIds = await teamRepository.getTeamMemberIDs(team.id);
  if (memberIds.length >= team.max_members) {
    throw new HTTPError(400, 'Too many members for this team');
  }

  checkMemberFitsTeam(memberData, team);

  memberData.sports_id = team.sports_id;
  const member = await memberRepository.createMember(memberData);
  res.status(201).json(await memberRepository.getMemberByID(member.id));
}

export async function updateMember(req, res) {
  const memberData = updateMemberSchema.parse(req.body);

  const existing = await memberRepository.getMemberByID(req.params.id);
  if (!existing) {
    throw new HTTPError(404, 'Member not found');
  }

  // gender and birth date must still fit all the member's teams
  for (const team of await teamRepository.getTeamsByMemberID(existing.id)) {
    checkMemberFitsTeam(memberData, team);
  }

  await memberRepository.updateMember(req.params.id, memberData);
  res.status(200).json(await memberRepository.getMemberByID(req.params.id));
}

export async function deleteMember(req, res) {
  const deleted = await memberRepository.deleteMember(req.params.id);
  if (!deleted) {
    throw new HTTPError(404, 'Member not found');
  }
  res.status(200).send({ message: 'Member deleted' });
}