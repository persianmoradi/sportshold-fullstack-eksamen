
import HTTPError from '../errorhandling/HTTPError.js';

const SEASON_YEAR = 2026;

// Aldersgrænser for de forskellige hold
const AGE_GROUPS = {
    U10: { min: 0, max: 10 },
    U12: { min: 11, max: 12 },
    U14: { min: 13, max: 14 },
    U16: { min: 15, max: 16 },
    U18: { min: 17, max: 18 },
    Senior: { min: 18, max: Infinity },
    Veteran: { min: 35, max: Infinity }
};

export function checkMemberFitsTeam(member, team) {
    // Kontrollerer køn
    if (team.gender !== 'mixed' && member.gender !== team.gender) {
        throw new HTTPError(409, 'Member gender does not match the team');
    }

    // Beregner medlemmets alder
    const age = SEASON_YEAR - Number(member.birth_date.slice(0, 4));

    // Finder holdets aldersgrænser
    const ageGroup = AGE_GROUPS[team.age_group];

    // Kontrollerer medlemmets alder
    if (!ageGroup || age < ageGroup.min || age > ageGroup.max) {
        throw new HTTPError(409, 'Member age does not match the team');
    }
}
