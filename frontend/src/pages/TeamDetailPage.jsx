
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getTeamById, getTeamMembers, deleteTeam } from "../api/teamApi.js";

export default function TeamDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [team, setTeam] = useState(null);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadTeam() {
            setLoading(true);
            setError(null);

            try {
                const teamData = await getTeamById(id);
                const memberData = await getTeamMembers(id);

                setTeam(teamData);
                setMembers(memberData);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadTeam();
    }, [id]);

    //Funktion til sletning af hold
    async function handleDelete() {
        const confirmed = window.confirm(
            "Er du sikker på, at du vil slette dette hold?"
        );

        // Afslut funktionen, hvis brugeren annullerer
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
        return <p>Indlæser hold...</p>;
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

            <h2>Holdinformation</h2>

            <p>Sportsgren ID: {team.sports_id}</p>
            <p>Træner ID: {team.coach_id}</p>
            <p>Køn: {team.gender}</p>
            <p>Aldersgruppe: {team.age_group}</p>
            <p>Kapacitet: {team.max_members}</p>
            <p>Antal medlemmer: {members.length}</p>

            <h2>Medlemmer</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Navn</th>
                        <th>Email</th>
                        <th>Fødselsdato</th>
                    </tr>
                </thead>

                <tbody>
                    {members.map(member => (
                        <tr key={member.id}>
                            <td>{member.id}</td>
                            <td>{member.name}</td>
                            <td>{member.email}</td>
                            <td>{member.birth_date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}