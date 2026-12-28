import { useState, useEffect } from "react";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import SuccessMessage from "../../components/common/SuccessMessage.jsx";
import { useParams, useNavigate, useLocation, Link } from "react-router";

//Import af getMembers er fjernet

import TeamInfo from "../../components/teams/TeamInfo.jsx";
import TeamMemberList from "../../components/teams/TeamMemberList.jsx";
import AddMemberToTeam from "../../components/teams/AddMemberToTeam.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";

import {
    getTeamById,
    getTeamMembers,
    deleteTeam,
    addMemberToTeam,
    removeMemberFromTeam,
    getEligibleMembers // NYT: Henter relevante medlemmer
} from "../../api/teamApi.js";

export default function TeamDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [team, setTeam] = useState(null);
    const [members, setMembers] = useState([]);

    // ÆNDRET: Indeholder kun relevante medlemmer
    const [availableMembers, setAvailableMembers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // Besked kan komme fra siden før (fx "Medlemmet blev oprettet")
    const location = useLocation();
    const [success, setSuccess] = useState(location.state?.success || null);

    useEffect(() => {
        async function loadTeam() {
            setLoading(true);
            setError(null);
            setTeam(null);

            try {
                const teamData = await getTeamById(id);
                const memberData = await getTeamMembers(id);

                // NYT: Henter filtrerede medlemmer fra backenden
                const eligibleMembers = await getEligibleMembers(id);

                setTeam(teamData);
                setMembers(memberData);

                // NYT: Gemmer relevante medlemmer i state
                setAvailableMembers(eligibleMembers);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadTeam();
    }, [id]);

    // filter-funktion er fjernet, da filtreringen nu håndteres i backenden.

    async function handleAddMember(memberId) {
        setError(null);
        setSuccess(null);

        try {
            await addMemberToTeam(id, memberId);

            const updatedMembers = await getTeamMembers(id);
            setMembers(updatedMembers);

            // NYT: Opdaterer dropdown efter tilføjelse
            const eligibleMembers = await getEligibleMembers(id);
            setAvailableMembers(eligibleMembers);

            setSuccess("Medlemmet blev tilføjet til holdet");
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
        setSuccess(null);

        try {
            await removeMemberFromTeam(id, memberId);

            const updatedMembers = await getTeamMembers(id);
            setMembers(updatedMembers);

            // NYT: Opdaterer dropdown efter fjernelse
            const eligibleMembers = await getEligibleMembers(id);
            setAvailableMembers(eligibleMembers);

            setSuccess("Medlemmet blev fjernet fra holdet");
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
        return <ErrorMessage message={error || "Holdet blev ikke fundet."} />;
    }

    return (
        <div>
            <Link to="/teams">Tilbage til holdoversigt</Link>

            <h1>{team.name}</h1>

            <Link className="button" to={`/teams/${id}/edit`}>Rediger hold</Link>

            <button onClick={handleDelete}>
                Slet hold
            </button>

            <ErrorMessage message={error} />
            <SuccessMessage message={success} />

            <TeamInfo
                team={team}
                memberCount={members.length}
            />

            <TeamMemberList
                members={members}
                onRemove={handleRemoveMember}
            />

            {/* Formular til tilføjelse af relevante medlemmer */}
            <AddMemberToTeam
                availableMembers={availableMembers}
                onAdd={handleAddMember}
            />
        </div>
    );
}