import { useState, useEffect } from "react";
import { getTeams } from "../api/teamApi.js";
import { Link } from "react-router";

export default function TeamsPage() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadTeams() {
            try {
                const data = await getTeams();
                setTeams(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadTeams();
    }, []);

    if (loading) {
        return <p>Indlæser hold</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>Holdoversigt</h1>
            <Link to="/teams/create">Opret nyt hold</Link>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Holdnavn</th>
                        <th>Sportsgren ID</th>
                        <th>Træner ID</th>
                        <th>Køn</th>
                        <th>Aldersgruppe</th>
                        <th>Kapacitet</th>
                    </tr>
                </thead>

                <tbody>
                    {teams.map(team => (
                        <tr key={team.id}>
                            <td>{team.id}</td>
                            <td>
                                <Link to={`/teams/${team.id}`}>
                                    {team.name}
                                </Link>
                            </td>
                            <td>{team.sports_id}</td>
                            <td>{team.coach_id}</td>
                            <td>{team.gender}</td>
                            <td>{team.age_group}</td>
                            <td>{team.max_members}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
