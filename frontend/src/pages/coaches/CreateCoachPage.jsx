import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import CoachForm from "../../components/coaches/CoachForm.jsx";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import { createCoach } from "../../api/coachApi.js";
import { getSports } from "../../api/sportApi.js";

export default function CreateCoachPage() {
    const navigate = useNavigate();
    const [sports, setSports] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadSports() {
            try {
                setSports(await getSports());
            } catch (error) {
                setError(error.message);
            }
        }

        loadSports();
    }, []);

    async function handleSubmit(coach) {
        setError(null);

        try {
            await createCoach(coach);
            navigate("/coaches", {
                state: { success: "Træneren blev oprettet" }
            });
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <Link to="/coaches">Tilbage til trænerliste</Link>

            <h1>Opret træner</h1>

            <ErrorMessage message={error} />

            <CoachForm
                sports={sports}
                onSubmit={handleSubmit}
                submitLabel="Opret træner"
            />
        </div>
    );
}
