
import { useState, useEffect } from "react";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import { useNavigate, Link } from "react-router";
import { createTraining } from "../../api/trainingApi.js";
import { getTeams } from "../../api/teamApi.js";
import { getFacilities } from "../../api/facilityApi.js";
import TrainingForm from "../../components/trainings/TrainingForm.jsx";

export default function CreateTrainingPage() {
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    const [teams, setTeams] = useState([]);
    const [facilities, setFacilities] = useState([]);

    useEffect(() => {
        async function loadData() {
            try {
                setTeams(await getTeams());
                setFacilities(await getFacilities());
            } catch (error) {
                setError(error.message);
            }
        }

        loadData();
    }, []);

    async function handleCreate(training) {
        setError(null);

        try {
            await createTraining(training);
            navigate("/trainings");
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <Link to="/trainings">Tilbage til træningsoversigt</Link>

            <h1>Opret træning</h1>

            <ErrorMessage message={error} />

            <TrainingForm
            teams={teams}
            facilities={facilities}
            onSubmit={handleCreate}
            />
        </div>
    );
}