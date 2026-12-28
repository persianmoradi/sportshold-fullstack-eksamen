// TrainingsPage: oversigt + opret træning
import { useState, useEffect } from "react";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import { getTrainings } from "../../api/trainingApi.js";
import { getTeams } from "../../api/teamApi.js";
import { getFacilities } from "../../api/facilityApi.js";
import { Link } from "react-router";
import TrainingList from "../../components/trainings/TrainingList.jsx"
import SearchFilterBar from "../../components/common/SearchFilterBar.jsx";
import Select from "../../components/common/Select.jsx";

export default function TrainingsPage() {
    const [trainings, setTrainings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [teams, setTeams] = useState([]);
    const [facilities, setFacilities] = useState([]);
    const [search, setSearch] = useState("");
    const [sport, setSport] = useState("");
    const [facility, setFacility] = useState("");

    useEffect(() => {
        async function loadTrainings() {
            try {
                const data = await getTrainings();
                setTrainings(data);
                setTeams(await getTeams());
                setFacilities(await getFacilities());
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadTrainings();
    }, []);

    if (loading) {
        return <p>Indlæser træninger</p>;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    const sportOptions = [...new Set(teams.map(team => team.sport_name))]
        .map(name => ({ value: name, label: name }));

    const facilityOptions = facilities
        .map(facility => ({ value: facility.id, label: facility.name }));

    const filteredTrainings = trainings.filter(training => {
        const team = teams.find(team => team.id === training.team_id);
        if (sport !== "" && team?.sport_name !== sport) return false;
        if (facility !== "" && training.facility_id !== Number(facility)) return false;
        const teamName = `${team?.sport_name} ${team?.name}`;
        return teamName.toLowerCase().includes(search.toLowerCase());
    });

    return (
        <div>
            <h1>Træningsoversigt</h1>
    
            <Link className="button" to="/trainings/create">Opret ny træning</Link>

            <SearchFilterBar search={search} onSearchChange={setSearch} placeholder="Søg efter hold..." />

            <div className="filters">
                <Select
                    label="Sport"
                    value={sport}
                    onChange={event => setSport(event.target.value)}
                    options={sportOptions}
                    placeholder="Alle sportsgrene"
                />

                <Select
                    label="Sted"
                    value={facility}
                    onChange={event => setFacility(event.target.value)}
                    options={facilityOptions}
                    placeholder="Alle steder"
                />
            </div>

            <TrainingList
                trainings={filteredTrainings}
                teams={teams}
                facilities={facilities}
            />
        </div>
    );
}
