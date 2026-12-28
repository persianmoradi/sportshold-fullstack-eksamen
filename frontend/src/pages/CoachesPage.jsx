import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import CoachTable from "../components/coaches/CoachTable.jsx";
import SearchFilterBar from "../components/common/SearchFilterBar.jsx";
import ErrorMessage from "../components/common/ErrorMessage.jsx";
import SuccessMessage from "../components/common/SuccessMessage.jsx";
import { getCoaches } from "../api/coachApi.js";
import { getSports } from "../api/sportApi.js";

export default function CoachesPage() {
    const [coaches, setCoaches] = useState([]);
    const [sports, setSports] = useState([]);
    const [search, setSearch] = useState("");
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

    const filteredCoaches = coaches.filter(coach => {
        const sportName = sports.find(sport => sport.id === coach.sports_id)?.name ?? "";
        return `${coach.name} ${sportName}`.toLowerCase().includes(search.toLowerCase());
    });

    return (
        <div>
            <h1>Trænere</h1>
            <Link className="button" to="/coaches/create">Opret ny træner</Link>
            <SearchFilterBar search={search} onSearchChange={setSearch} />
            <SuccessMessage message={location.state?.success} />
            <ErrorMessage message={error} />
            <CoachTable coaches={filteredCoaches} sports={sports} />
        </div>
    );
}
