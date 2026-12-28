import { getSports } from "./sportApi.js";
import { getCoaches } from "./coachApi.js";
import { getMembers } from "./memberApi.js";

const API_URL = "http://localhost:3000/teams";

// fælles for alle kald: send, og vis backendens fejlbesked hvis det går galt
async function request(url, options) {
    const response = await fetch(url, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

// siderne skal bruge navne og antal, men backend sender kun id'er
function addNames(team, sports, coaches) {
    return {
        ...team,
        sport_name: sports.find(sport => sport.id === team.sports_id)?.name,
        coach_name: coaches.find(coach => coach.id === team.coach_id)?.name,
        member_count: team.member_ids.length
    };
}

export async function getTeams() {
    const teams = await request(API_URL);
    const sports = await getSports();
    const coaches = await getCoaches();

    return teams.map(team => addNames(team, sports, coaches));
}

export async function getTeamById(id) {
    const team = await request(`${API_URL}/${id}`);
    const sports = await getSports();
    const coaches = await getCoaches();

    return addNames(team, sports, coaches);
}

export async function createTeam(team) {
    return request(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(team)
    });
}

export async function updateTeam(id, updatedTeam) {
    return request(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTeam)
    });
}

export async function deleteTeam(id) {
    return request(`${API_URL}/${id}`, { method: "DELETE" });
}

export async function getTeamMembers(id) {
    const team = await request(`${API_URL}/${id}`);
    const members = await getMembers();

    return members.filter(member => team.member_ids.includes(member.id));
}

//Nyt i forhold til memberRules for hvillke medlemmer som kommer i dropdown menuen
export async function getEligibleMembers(id) {
    return request(`${API_URL}/${id}/eligible-members`);
}

export async function addMemberToTeam(teamId, memberId) {
    const team = await request(`${API_URL}/${teamId}`);

    return updateTeam(teamId, {
        ...team,
        member_ids: [...team.member_ids, Number(memberId)]
    });
}

export async function removeMemberFromTeam(teamId, memberId) {
    const team = await request(`${API_URL}/${teamId}`);

    return updateTeam(teamId, {
        ...team,
        member_ids: team.member_ids.filter(
            id => id !== Number(memberId)
        )
    });
}