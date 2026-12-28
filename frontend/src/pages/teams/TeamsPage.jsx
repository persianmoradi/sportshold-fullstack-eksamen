import { useState, useEffect } from "react";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import { getTeams } from "../../api/teamApi.js";
import { Link } from "react-router";
import TeamList from "../../components/teams/TeamList.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import SearchFilterBar from "../../components/common/SearchFilterBar.jsx";
import Select from "../../components/common/Select.jsx";

export default function TeamsPage() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const [sport, setSport] = useState("");
    const [gender, setGender] = useState("");
    const [ageGroup, setAgeGroup] = useState("");

    useEffect(() => {
        async function loadTeams() {
            try {
                const data = await getTeams();
                setTeams(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadTeams();
    }, []);

    const sportOptions = [...new Set(teams.map(team => team.sport_name))]
        .map(name => ({ value: name, label: name }));

    const genderOptions = [
        { value: "male", label: "Drenge / Herrer" },
        { value: "female", label: "Piger / Damer" },
        { value: "mixed", label: "Mix" }
    ];

    const ageOptions = ["U10", "U12", "U14", "U16", "U18", "Senior", "Veteran"]
        .map(age => ({ value: age, label: age }));

    const filteredTeams = teams.filter(team =>
        (sport === "" || team.sport_name === sport) &&
        (gender === "" || team.gender === gender) &&
        (ageGroup === "" || team.age_group === ageGroup) &&
        `${team.name} ${team.sport_name} ${team.coach_name}`.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return <LoadingSpinner message="Indlæser hold..." />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <div>
            <h1>Holdoversigt</h1>
    
            <Link className="button" to="/teams/create">Opret nyt hold</Link>
    
            <SearchFilterBar search={search} onSearchChange={setSearch} />

            <div className="filters">
                <Select
                    label="Sport"
                    value={sport}
                    onChange={event => setSport(event.target.value)}
                    options={sportOptions}
                    placeholder="Alle sportsgrene"
                />

                <Select
                    label="Køn"
                    value={gender}
                    onChange={event => setGender(event.target.value)}
                    options={genderOptions}
                    placeholder="Alle"
                />

                <Select
                    label="Aldersgruppe"
                    value={ageGroup}
                    onChange={event => setAgeGroup(event.target.value)}
                    options={ageOptions}
                    placeholder="Alle"
                />
            </div>

            <TeamList teams={filteredTeams} />
        </div>
    );
}
