import { useState, useEffect } from "react";
import { getTeams } from "../api/teamApi.js";
import { Link } from "react-router";
import TeamList from "../components/teams/TeamList.jsx";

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
    
            <TeamList teams={teams} />
        </div>
    );
}
