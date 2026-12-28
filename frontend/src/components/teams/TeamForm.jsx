// TeamForm: form til både opret og rediger hold

import { useState, useEffect } from "react";
import ErrorMessage from "../common/ErrorMessage.jsx";
import { getSports } from "../../api/sportApi.js";
import { getCoaches } from "../../api/coachApi.js";

const age_groups = [
    "U10",
    "U12",
    "U14",
    "U16",
    "U18",
    "Senior",
    "Veteran"
];

export default function TeamForm({
    initialTeam,
    onSubmit,
    buttonText,
    isEdit = false
}) {

    const [name, setName] = useState(initialTeam.name);
    const [sportsId, setSportsId] = useState(initialTeam.sports_id);
    const [coachId, setCoachId] = useState(initialTeam.coach_id);
    const [gender, setGender] = useState(initialTeam.gender);
    const [ageGroup, setAgeGroup] = useState(initialTeam.age_group);
    const [maxMembers, setMaxMembers] = useState(initialTeam.max_members);

    const [sports, setSports] = useState([]);
    const [coaches, setCoaches] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadData() {
            try {
                const sportsData = await getSports();
                const coachesData = await getCoaches();

                setSports(sportsData);
                setCoaches(coachesData);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    // Filtrerer trænere efter den valgte sportsgren
    const filteredCoaches = coaches.filter(
        coach => coach.sports_id === Number(sportsId)
    );

    // Nulstiller træneren, når sportsgrenen ændres
    function handleSportChange(event) {
        setSportsId(event.target.value);
        setCoachId("");
    }

    function handleSubmit(event) {
        event.preventDefault();

        const team = {
            name: name,
            sports_id: Number(sportsId),
            coach_id: Number(coachId),
            gender: gender,
            age_group: ageGroup,
            max_members: Number(maxMembers)
        };

        onSubmit(team);
    }

    if (loading) return <p>Indlæser formular...</p>;
    if (error) return <ErrorMessage message={error} />;

    return (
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
                <label>Sportsgren</label>
                <select
                    value={sportsId}
                    onChange={handleSportChange}
                    disabled={isEdit} 
                    required
                >
                    <option value="">Vælg sportsgren</option>

                    {sports.map(sport => (
                        <option key={sport.id} value={sport.id}>
                            {sport.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label>Træner</label>
                <select
                    value={coachId}
                    onChange={event => setCoachId(event.target.value)}
                    disabled={!sportsId}
                    required
                >
                    <option value="">Vælg træner</option>

                    {filteredCoaches.map(coach => (
                        <option key={coach.id} value={coach.id}>
                            {coach.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label>Køn</label>
                <select
                    value={gender}
                    onChange={event => setGender(event.target.value)}
                    required
                >
                    <option value="">Vælg køn</option>
                    <option value="male">Drenge / Herrer</option>
                    <option value="female">Piger / Damer</option>
                    <option value="mixed">Mix</option>
                </select>
            </div>

            <div>
                <label>Aldersgruppe</label>
            <select
            value={ageGroup}
            onChange={event => setAgeGroup(event.target.value)}
            required
            >
        <option value="">Vælg aldersgruppe</option>

        {age_groups.map(group => (
            <option key={group} value={group}>
                {group}
                </option>))}
                </select>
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

            <button type="submit">{buttonText}</button>
        </form>
    );
}
