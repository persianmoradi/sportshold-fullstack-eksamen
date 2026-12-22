import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getMembers } from "../api/memberApi.js";
import TeamInfo from "../components/teams/TeamInfo.jsx";
import TeamMemberList from "../components/teams/TeamMemberList.jsx";
import AddMemberToTeam from "../components/teams/AddMemberToTeam.jsx";
import LoadingSpinner from "../components/common/LoadingSpinner.jsx";

import {
    getTeamById,
    getTeamMembers,
    deleteTeam,
    addMemberToTeam,
    removeMemberFromTeam
} from "../api/teamApi.js";

export default function TeamDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [team, setTeam] = useState(null);
    const [members, setMembers] = useState([]);

    const [allMembers, setAllMembers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadTeam() {
            setLoading(true);
            setError(null);
            setTeam(null);

            try {
                const teamData = await getTeamById(id);
                const memberData = await getTeamMembers(id);

                const allMemberData = await getMembers();

                setTeam(teamData);
                setMembers(memberData);
                setAllMembers(allMemberData);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadTeam();
    }, [id]);

    const availableMembers = allMembers.filter(
        member => !members.some(
            teamMember => teamMember.id === member.id
        )
    );

    async function handleAddMember(memberId) {
        setError(null);

        try {
            await addMemberToTeam(id, memberId);

            const updatedMembers = await getTeamMembers(id);
            setMembers(updatedMembers);

            return true;
        } catch (error) {
            setError(error.message);
            return false;
        }
    }

    async function handleRemoveMember(memberId) {
        const confirmed = window.confirm(
            "Er du sikker på, at du vil fjerne medlemmet fra holdet?"
        );

        if (!confirmed) {
            return;
        }

        setError(null);

        try {
            await removeMemberFromTeam(id, memberId);

            const updatedMembers = await getTeamMembers(id);
            setMembers(updatedMembers);
        } catch (error) {
            setError(error.message);
        }
    }

    async function handleDelete() {
        const confirmed = window.confirm(
            "Er du sikker på, at du vil slette dette hold?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteTeam(id);
            navigate("/teams");
        } catch (error) {
            setError(error.message);
        }
    }

    if (loading) {
        return <LoadingSpinner message="Indlæser hold..." />;
    }

    if (!team) {
        return <p>{error || "Holdet blev ikke fundet."}</p>;
    }

    return (
        <div>
            <Link to="/teams">Tilbage til holdoversigt</Link>

            <h1>{team.name}</h1>

            <Link to={`/teams/${id}/edit`}>Rediger hold</Link>

            <button onClick={handleDelete}>
                Slet hold
            </button>

            {error && <p>{error}</p>}

            <TeamInfo
                team={team}
                memberCount={members.length}
            />

            {/* Erstatter den tidligere tabel */}
            <TeamMemberList
                members={members}
                onRemove={handleRemoveMember}
            />

            {/* Formular til tilføjelse af medlemmer */}
            <AddMemberToTeam
                availableMembers={availableMembers}
                onAdd={handleAddMember}
            />
        </div>
    );
}
