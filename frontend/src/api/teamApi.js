import { teams } from "../mocks/teams.js";
import { members } from "../mocks/members.js";
import { teamMembers } from "../mocks/teamMembers.js";
import { sports } from "../mocks/sports.js";
import { coaches } from "../mocks/coaches.js";

// const API_URL = "http://localhost:3000/teams";


// ========== MOCK DATA ==========

// Hent alle hold
export async function getTeams() {
    return teams.map(team => ({
        ...team,

        sport_name: sports.find(
            sport => sport.id === team.sports_id
        )?.name,

        coach_name: coaches.find(
            coach => coach.id === team.coach_id
        )?.name,

        member_count: teamMembers.filter(
            tm => tm.team_id === team.id
        ).length
    }));
}

// Hent et bestemt hold
export async function getTeamById(id) {
    const team = teams.find(team => team.id === Number(id));

    if (!team) {
        return undefined;
    }

    return {
        ...team,

        sport_name: sports.find(
            sport => sport.id === team.sports_id
        )?.name,

        coach_name: coaches.find(
            coach => coach.id === team.coach_id
        )?.name
    };
}

// Opret et hold
export async function createTeam(team) {
    team.id = Math.max(0, ...teams.map(t => t.id)) + 1;
    teams.push(team);
    return team;
}

// Opdater et hold
export async function updateTeam(id, updatedTeam) {
    const team = teams.find(team => team.id === Number(id));

    if (!team) {
        throw new Error("Team not found");
    }

    Object.assign(team, updatedTeam);
    return team;
}

// Slet et hold
export async function deleteTeam(id) {
    const index = teams.findIndex(team => team.id === Number(id));

    if (index === -1) {
        throw new Error("Team not found");
    }

    teams.splice(index, 1);

    // Fjern holdets medlemsrelationer
    for (let i = teamMembers.length - 1; i >= 0; i--) {
        if (teamMembers[i].team_id === Number(id)) {
            teamMembers.splice(i, 1);
        }
    }
}

// Hent medlemmer på et hold
export async function getTeamMembers(id) {
    const relations = teamMembers.filter(
        tm => tm.team_id === Number(id)
    );

    const memberIds = relations.map(tm => tm.member_id);

    return members.filter(member => memberIds.includes(member.id));
}


// ========== REST API ==========

/*

// Hent alle hold
export async function getTeams() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not fetch teams");
    }

    return response.json();
}

// Hent et bestemt hold
export async function getTeamById(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Could not fetch team");
    }

    return response.json();
}

// Opret et hold
export async function createTeam(team) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(team)
    });

    if (!response.ok) {
        throw new Error("Could not create team");
    }

    return response.json();
}

// Opdater et hold
export async function updateTeam(id, updatedTeam) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedTeam)
    });

    if (!response.ok) {
        throw new Error("Could not update team");
    }

    return response.json();
}

// Slet et hold
export async function deleteTeam(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Could not delete team");
    }
}

// Hent medlemmer på et hold
export async function getTeamMembers(id) {
    const response = await fetch(`${API_URL}/${id}/members`);

    if (!response.ok) {
        throw new Error("Could not fetch team members");
    }

    return response.json();
}

*/