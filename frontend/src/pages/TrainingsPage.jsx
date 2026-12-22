// TrainingsPage: oversigt + opret træning
import { useState, useEffect } from "react";
import { getTrainings, deleteTraining } from "../api/trainingApi.js";
import { getTeams } from "../api/teamApi.js";
import { getFacilities } from "../api/facilityApi.js";
import { Link } from "react-router";
import TrainingList from "../components/trainings/TrainingList.jsx"

export default function TrainingsPage() {
    const [trainings, setTrainings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [teams, setTeams] = useState([]);
    const [facilities, setFacilities] = useState([]);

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
    
            // Afslut funktionen, hvis brugeren annullerer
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
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>Træningsoversigt</h1>
    
            <Link to="/trainings/create">Opret ny træning</Link>
    
            <TrainingList
                trainings={trainings}
                teams={teams}
                facilities={facilities}
                onDelete={handleDelete}
            />
        </div>
    );
}
