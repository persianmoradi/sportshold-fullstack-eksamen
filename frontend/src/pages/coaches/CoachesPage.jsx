import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import CoachTable from "../../components/coaches/CoachTable.jsx";
import SearchFilterBar from "../../components/common/SearchFilterBar.jsx";
import Select from "../../components/common/Select.jsx";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import SuccessMessage from "../../components/common/SuccessMessage.jsx";
import { getCoaches } from "../../api/coachApi.js";
import { getSports } from "../../api/sportApi.js";

export default function CoachesPage() {
    const [coaches, setCoaches] = useState([]);
    const [sports, setSports] = useState([]);
    const [search, setSearch] = useState("");
    const [sportId, setSportId] = useState("");
    const [error, setError] = useState(null);
    const location = useLocation();

    useEffect(() => {
        async function load() {
            try {
                setCoaches(await getCoaches());
                setSports(await getSports());
            } catch (error) {
                setError(error.message);
            }
        }

        load();
    }, []);

    const sportOptions = sports.map(sport => ({ value: sport.id, label: sport.name }));

    const filteredCoaches = coaches.filter(coach => {
        if (sportId !== "" && coach.sports_id !== Number(sportId)) return false;
        const sportName = sports.find(sport => sport.id === coach.sports_id)?.name ?? "";
        return `${coach.name} ${sportName}`.toLowerCase().includes(search.toLowerCase());
    });

    return (
        <div>
            <h1>Trænere</h1>
            <Link className="button" to="/coaches/create">Opret ny træner</Link>
            <SearchFilterBar search={search} onSearchChange={setSearch} />
            <div className="filters">
                <Select
                    label="Sport"
                    value={sportId}
                    onChange={event => setSportId(event.target.value)}
                    options={sportOptions}
                    placeholder="Alle sportsgrene"
                />
            </div>
            <SuccessMessage message={location.state?.success} />
            <ErrorMessage message={error} />
            <CoachTable coaches={filteredCoaches} sports={sports} />
        </div>
    );
}
