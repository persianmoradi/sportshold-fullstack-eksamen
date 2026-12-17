
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getTeamById, updateTeam } from "../api/teamApi.js";

export default function EditTeamPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [sportsId, setSportsId] = useState("");
    const [coachId, setCoachId] = useState("");
    const [gender, setGender] = useState("");
    const [ageGroup, setAgeGroup] = useState("");
    const [maxMembers, setMaxMembers] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Hent holdets eksisterende oplysninger
    useEffect(() => {
        async function loadTeam() {
            setLoading(true);
            setError(null);

            try {
                const team = await getTeamById(id);

                if (!team) {
                    throw new Error("Holdet blev ikke fundet.");
                }

                setName(team.name);
                setSportsId(team.sports_id);
                setCoachId(team.coach_id);
                setGender(team.gender);
                setAgeGroup(team.age_group);
                setMaxMembers(team.max_members);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadTeam();
    }, [id]);

    // Opdater holdet
    async function handleSubmit(event) {
        event.preventDefault();
        setError(null);

        const updatedTeam = {
            name: name,
            sports_id: Number(sportsId),
            coach_id: Number(coachId),
            gender: gender,
            age_group: ageGroup,
            max_members: Number(maxMembers)
        };

        try {
            await updateTeam(id, updatedTeam);
            navigate(`/teams/${id}`);
        } catch (error) {
            setError(error.message);
        }
    }

    if (loading) {
        return <p>Indlæser hold...</p>;
    }

    return (
        <div>
            <Link to={`/teams/${id}`}>Tilbage til hold</Link>

            <h1>Rediger hold</h1>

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

                <button type="submit">Gem ændringer</button>

            </form>
        </div>
    );
}
