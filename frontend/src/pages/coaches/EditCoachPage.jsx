import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import CoachForm from "../../components/coaches/CoachForm.jsx";
import ConfirmDialog from "../../components/common/ConfirmDialog.jsx";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import { getCoachById, updateCoach, deleteCoach } from "../../api/coachApi.js";
import { getSports } from "../../api/sportApi.js";

export default function EditCoachPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [coach, setCoach] = useState(null);
    const [sports, setSports] = useState([]);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                setCoach(await getCoachById(id));
                setSports(await getSports());
            } catch (error) {
                setError(error.message);
            }
        }

        load();
    }, [id]);

    async function handleSubmit(updated) {
        setError(null);

        try {
            await updateCoach(id, updated);
            navigate("/coaches", {
                state: { success: "Træneren blev gemt" }
            });
        } catch (error) {
            setError(error.message);
        }
    }

    async function handleDelete() {
        setError(null);
        setShowConfirm(false);

        try {
            await deleteCoach(id);
            navigate("/coaches", {
                state: { success: "Træneren blev slettet" }
            });
        } catch (error) {
            setError(error.message);
        }
    }

    if (!coach) return <p>Henter...</p>;

    return (
        <div>
            <Link to="/coaches">Tilbage til trænerliste</Link>

            <h1>Rediger træner</h1>

            <ErrorMessage message={error} />

            <CoachForm
                initialValues={coach}
                sports={sports}
                onSubmit={handleSubmit}
                submitLabel="Gem"
            />

            <button onClick={() => setShowConfirm(true)}>Slet træner</button>

            {showConfirm && (
                <ConfirmDialog
                    message="Er du sikker på, at du vil slette træneren?"
                    onConfirm={handleDelete}
                    onCancel={() => setShowConfirm(false)}
                />
            )}
        </div>
    );
}
