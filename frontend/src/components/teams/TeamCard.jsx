// TeamCard: kort med holdets navn, sport, træner, kapacitet
import { Link } from "react-router";
import CapacityBar from "./CapacityBar.jsx";

export default function TeamCard({ team, memberCount }) {
    return (
        <div className="card">
            <h2>{team.name}</h2>

            <p>Sportsgren: {team.sport_name}</p>
            <p>Træner: {team.coach_name}</p>
            <p>Køn: {team.gender}</p>
            <p>Aldersgruppe: {team.age_group}</p>

            <CapacityBar
                memberCount={memberCount}
                maxMembers={team.max_members}
            />

            <Link className="button" to={`/teams/${team.id}`}>
                Se hold
            </Link>
        </div>
    );
}