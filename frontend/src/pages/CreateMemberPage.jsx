import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import MemberForm from "../components/members/MemberForm.jsx";
import { getTeams } from "../api/teamApi.js";
import { createMember } from "../api/memberApi.js";
import ErrorMessage from "../components/common/ErrorMessage.jsx";

export default function CreateMemberPage() {
    const navigate = useNavigate();
    const [teams, setTeams] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadTeams() {
            try {
                setTeams(await getTeams());
            } catch (error) {
                setError(error.message);
            }
        }

        loadTeams();
    }, []);

    async function handleSubmit(member) {
        setError(null);

        try {
            await createMember(member);
            navigate(`/teams/${member.team_id}`);
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <h1>Opret medlem</h1>

            <ErrorMessage message={error} />

            <MemberForm
                teams={teams}
                onSubmit={handleSubmit}
                submitLabel="Opret medlem"
            />
        </div>
    );
}