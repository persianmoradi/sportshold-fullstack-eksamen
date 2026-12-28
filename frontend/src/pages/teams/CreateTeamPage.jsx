
import { useState } from "react";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import { useNavigate, Link } from "react-router";
import { createTeam } from "../../api/teamApi.js";
import TeamForm from "../../components/teams/TeamForm.jsx";

export default function CreateTeamPage() {
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    const initialTeam = {
        name: "",
        sports_id: "",
        coach_id: "",
        gender: "",
        age_group: "",
        max_members: ""
    };

    async function handleCreate(team) {
        setError(null);

        try {
            await createTeam(team);
            navigate("/teams");
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <Link to="/teams">Tilbage til holdoversigt</Link>

            <h1>Opret hold</h1>

            <ErrorMessage message={error} />

            <TeamForm
                initialTeam={initialTeam}
                onSubmit={handleCreate}
                buttonText="Opret hold"
            />
        </div>
    );
}
