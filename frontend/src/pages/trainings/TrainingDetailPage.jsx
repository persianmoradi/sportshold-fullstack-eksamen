// TrainingDetailPage: info om én træning + rediger/slet
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getTrainingById, deleteTraining } from "../../api/trainingApi.js";
import { getTeams } from "../../api/teamApi.js";
import { getFacilities } from "../../api/facilityApi.js";
import ConfirmDialog from "../../components/common/ConfirmDialog.jsx";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";

export default function TrainingDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [training, setTraining] = useState(null);
    const [teams, setTeams] = useState([]);
    const [facilities, setFacilities] = useState([]);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        getTrainingById(id).then(data => setTraining(data)).catch(error => setError(error.message));
        getTeams().then(data => setTeams(data));
        getFacilities().then(data => setFacilities(data));
    }, [id]);

    async function handleDelete() {
        setError("");
        setShowConfirm(false);

        try {
            await deleteTraining(id);
            navigate("/trainings");
        } catch (error) {
            setError(error.message);
        }
    }

    if (!training) return <ErrorMessage message={error} />;

    const team = teams.find(team => team.id === training.team_id);
    const facility = facilities.find(facility => facility.id === training.facility_id);

    return (
        <div>
            <ErrorMessage message={error} />

            <h2>{team?.sport_name} - {team?.name}</h2>
            <p>Sted: {facility?.name}</p>
            <p>Start: {new Date(training.starts_at).toLocaleString("da-DK")}</p>
            <p>Slut: {new Date(training.ends_at).toLocaleString("da-DK")}</p>

            <button onClick={() => setShowConfirm(true)}>Slet træning</button>

            {showConfirm && (
                <ConfirmDialog
                    message="Er du sikker på, at du vil slette træningen?"
                    onConfirm={handleDelete}
                    onCancel={() => setShowConfirm(false)}
                />
            )}

            <Link className="button" to={`/trainings/${id}/edit`}>Rediger</Link>
        </div>
    );
}
