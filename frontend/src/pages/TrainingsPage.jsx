// TrainingsPage: oversigt + opret træning
import { useState, useEffect } from "react";
import ErrorMessage from "../components/common/ErrorMessage.jsx";
import { getTrainings, deleteTraining } from "../api/trainingApi.js";
import { getTeams } from "../api/teamApi.js";
import { getFacilities } from "../api/facilityApi.js";
import { Link } from "react-router";
import TrainingList from "../components/trainings/TrainingList.jsx"
import SearchFilterBar from "../components/common/SearchFilterBar.jsx";

export default function TrainingsPage() {
    const [trainings, setTrainings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [teams, setTeams] = useState([]);
    const [facilities, setFacilities] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        async function loadTrainings() {
            try {
                const data = await getTrainings();
                setTrainings(data);
                setTeams(await getTeams());
                setFacilities(await getFacilities());
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadTrainings();
    }, []);

    async function handleDelete(id) {
            const confirmed = window.confirm(
                "Er du sikker på, at du vil slette denne træning?"
            );
    
            if (!confirmed) {
                return;
            }
    
            try {
                await deleteTraining(id);
                setTrainings(trainings.filter(training => training.id !== id));
            } catch (error) {
                setError(error.message);
            }
        }

    if (loading) {
        return <p>Indlæser træninger</p>;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    const filteredTrainings = trainings.filter(training => {
        const team = teams.find(team => team.id === training.team_id);
        const teamName = `${team?.sport_name} ${team?.name}`;
        return teamName.toLowerCase().includes(search.toLowerCase());
    });

    return (
        <div>
            <h1>Træningsoversigt</h1>
    
            <Link className="button" to="/trainings/create">Opret ny træning</Link>

            <SearchFilterBar search={search} onSearchChange={setSearch} placeholder="Søg efter hold..." />

            <TrainingList
                trainings={filteredTrainings}
                teams={teams}
                facilities={facilities}
                onDelete={handleDelete}
            />
        </div>
    );
}
