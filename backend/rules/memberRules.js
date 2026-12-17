import HTTPError from '../errorhandling/HTTPError.js';
const SEASON_YEAR = 2026;

export function checkMemberFitsTeam(member, team) {
  if (team.gender !== 'mixed' && member.gender !== team.gender) {
    throw new HTTPError(409, 'Member gender does not match the team');
  }

  const age = SEASON_YEAR - Number(member.birth_date.slice(0, 4));

  const tooYoung =
    (team.age_group === 'Senior' && age < 18) ||
    (team.age_group === 'Veteran' && age < 35);
  
  const tooOld = team.age_group.startsWith('U') && age >= Number(team.age_group.slice(1));

  if (tooYoung || tooOld) {
    throw new HTTPError(409, 'Member age does not match the team');
  }
}