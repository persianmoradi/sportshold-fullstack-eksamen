import { members } from "../mocks/members.js";

export async function getMembers() {
    return members;
}

export async function getMemberById(id) {
    return members.find(member => member.id === id);
}

export async function getMembersByTeamId(teamId) {
    return members.filter(member => member.teamId === teamId);
}