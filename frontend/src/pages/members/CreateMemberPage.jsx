import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import MemberForm from "../../components/members/MemberForm.jsx";
import { getTeams } from "../../api/teamApi.js";
import { createMember } from "../../api/memberApi.js";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import { getSports } from "../../api/sportApi.js";
import { Link } from "react-router";


export default function CreateMemberPage() {
    const navigate = useNavigate();
    const [teams, setTeams] = useState([]);
    const [error, setError] = useState(null);
    const [sports, setSports] = useState([]);



    useEffect(() => {
        async function loadTeams() {
            try {
                setTeams(await getTeams());
                setSports(await getSports());

            } catch (error) {
                setError(error.message);
            }
        }

        loadTeams();
    }, []);

    async function handleSubmit(member) {
        setError(null);

        try {
            await createMember(member);
            navigate(`/teams/${member.team_id}`, {
                state: { success: "Medlemmet blev oprettet" }
            });
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <Link to="/members">Tilbage til medlemsliste</Link>

            <h1>Opret medlem</h1>

            <ErrorMessage message={error} />

            <MemberForm
                sports={sports}
                teams={teams}
                onSubmit={handleSubmit}
                submitLabel="Opret medlem"
            />
        </div>
    );
}