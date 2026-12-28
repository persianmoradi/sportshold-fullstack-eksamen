import { useState, useEffect } from "react";
import ErrorMessage from "../components/common/ErrorMessage.jsx";
import { getTeams } from "../api/teamApi.js";
import { Link } from "react-router";
import TeamList from "../components/teams/TeamList.jsx";
import LoadingSpinner from "../components/common/LoadingSpinner.jsx";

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
        return <LoadingSpinner message="Indlæser hold..." />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <div>
            <h1>Holdoversigt</h1>
    
            <Link className="button" to="/teams/create">Opret nyt hold</Link>
    
            <TeamList teams={teams} />
        </div>
    );
}
