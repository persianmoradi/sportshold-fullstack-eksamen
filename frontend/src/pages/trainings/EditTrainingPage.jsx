// EditTrainingPage: rediger en træning
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getTrainingById, updateTraining } from "../../api/trainingApi.js";
import { getTeams } from "../../api/teamApi.js";
import { getFacilities } from "../../api/facilityApi.js";
import TrainingForm from "../../components/trainings/TrainingForm.jsx";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";

export default function EditTrainingPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [training, setTraining] = useState(null);
    const [teams, setTeams] = useState([]);
    const [facilities, setFacilities] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        getTrainingById(id).then(data => setTraining(data)).catch(error => setError(error.message));
        getTeams().then(data => setTeams(data));
        getFacilities().then(data => setFacilities(data));
    }, [id]);

    async function handleSubmit(updated) {
        setError("");

        try {
            await updateTraining(id, updated);
            navigate(`/trainings/${id}`);
        } catch (error) {
            setError(error.message);
        }
    }

    if (!training) return <ErrorMessage message={error} />;

    return (
        <div>
            <h1>Rediger træning</h1>
            <ErrorMessage message={error} />
            <TrainingForm
                teams={teams}
                facilities={facilities}
                initialValues={training}
                submitLabel="Gem"
                onSubmit={handleSubmit}
            />
        </div>
    );
}
