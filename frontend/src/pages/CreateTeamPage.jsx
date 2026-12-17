import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { createTeam } from "../api/teamApi.js";

export default function CreateTeamPage() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [sportsId, setSportsId] = useState("");
    const [coachId, setCoachId] = useState("");
    const [gender, setGender] = useState("");
    const [ageGroup, setAgeGroup] = useState("");
    const [maxMembers, setMaxMembers] = useState("");
    const [error, setError] = useState(null);

    async function handleSubmit(event) {
        event.preventDefault();
        setError(null);

        const newTeam = {
            name: name,
            sports_id: Number(sportsId),
            coach_id: Number(coachId),
            gender: gender,
            age_group: ageGroup,
            max_members: Number(maxMembers)
        };

        try {
            await createTeam(newTeam);
            navigate("/teams");
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <Link to="/teams">Tilbage til holdoversigt</Link>
            <h1>Opret hold</h1>
            {error && <p>{error}</p>}
            <form onSubmit={handleSubmit}>

                <div>
                    <label>Holdnavn</label>
                    <input
                        type="text"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Sportsgren ID</label>
                    <input
                        type="number"
                        value={sportsId}
                        onChange={event => setSportsId(event.target.value)}
                        min="1"
                        required
                    />
                </div>
                <div>
                    <label>Træner ID</label>
                    <input
                        type="number"
                        value={coachId}
                        onChange={event => setCoachId(event.target.value)}
                        min="1"
                        required
                    />
                </div>
                <div>
                    <label>Køn</label>
                    <select
                        value={gender}
                        onChange={event => setGender(event.target.value)}
                        required>
                        <option value="">Vælg køn</option>
                        <option value="male">Drenge / Herrer</option>
                        <option value="female">Piger / Damer</option>
                        <option value="mixed">Mix</option>
                    </select>
                </div>
                <div>
                    <label>Aldersgruppe</label>
                    <input
                        type="text"
                        value={ageGroup}
                        onChange={event => setAgeGroup(event.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Maks. antal medlemmer</label>
                    <input
                        type="number"
                        value={maxMembers}
                        onChange={event => setMaxMembers(event.target.value)}
                        min="1"
                        required
                    />
                </div>
                <button type="submit">Opret hold</button>
            </form>
        </div>
    );
}
