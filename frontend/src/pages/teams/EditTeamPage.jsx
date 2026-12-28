import { useState, useEffect } from "react";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import { useParams, useNavigate, Link } from "react-router";
import { getTeamById, updateTeam } from "../../api/teamApi.js";
import TeamForm from "../../components/teams/TeamForm.jsx";

export default function EditTeamPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [team, setTeam] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadTeam() {
            setLoading(true);
            setError(null);
            setTeam(null);

            try {
                const data = await getTeamById(id);

                if (!data) {
                    throw new Error("Holdet blev ikke fundet.");
                }

                setTeam(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadTeam();
    }, [id]);

    async function handleUpdate(updatedTeam) {
        setError(null);

        try {
            await updateTeam(id, updatedTeam);
            navigate(`/teams/${id}`);
        } catch (error) {
            setError(error.message);
        }
    }

    if (loading) {
        return <p>Indlæser hold...</p>;
    }

    if (!team) {
        return <ErrorMessage message={error || "Holdet blev ikke fundet."} />;
    }

    return (
        <div>
            <Link to={`/teams/${id}`}>Tilbage til hold</Link>

            <h1>Rediger hold</h1>

            <ErrorMessage message={error} />

            <TeamForm
                key={id}
                initialTeam={team}
                onSubmit={handleUpdate}
                buttonText="Gem ændringer"
                isEdit={true}
            />
        </div>
    );
}
