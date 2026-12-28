import { useState, useEffect } from "react";
import ErrorMessage from "../../components/common/ErrorMessage.jsx";
import StatCard from "../../components/dashboard/StatCard.jsx";
import UpcomingTrainings from "../../components/dashboard/UpcomingTrainings.jsx";
import { getTeams } from "../../api/teamApi.js";
import { getMembers } from "../../api/memberApi.js";
import { getTrainings } from "../../api/trainingApi.js";
import { getFacilities } from "../../api/facilityApi.js";
import { getCoaches } from "../../api/coachApi.js";

export default function DashboardPage() {
    const [teams, setTeams] = useState([]);
    const [members, setMembers] = useState([]);
    const [trainings, setTrainings] = useState([]);
    const [facilities, setFacilities] = useState([]);
    const [coaches, setCoaches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadData() {
            try {
                setTeams(await getTeams());
                setMembers(await getMembers());
                setTrainings(await getTrainings());
                setFacilities(await getFacilities());
                setCoaches(await getCoaches());
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    if (loading) {
        return <p>Indlæser dashboard...</p>;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
      <div>
        <h1>Dashboard</h1>
        <div className="stat-grid">
          <StatCard title="Antal medlemmer" value={members.length} />
          <StatCard title="Antal hold" value={teams.length} />
          <StatCard title="Antal trænere" value={coaches.length} />
        </div>
        <UpcomingTrainings trainings={trainings} teams={teams} facilities={facilities} />
      </div>
    );
  }