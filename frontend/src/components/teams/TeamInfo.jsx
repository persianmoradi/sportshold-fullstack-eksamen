// TeamInfo: detaljer om ét hold

import CapacityBar from "./CapacityBar.jsx";

export default function TeamInfo({ team, memberCount }) {
    return (
        <div>
            <h2>Holdinformation</h2>

            <p>Sportsgren: {team.sport_name}</p>
            <p>Træner: {team.coach_name}</p>
            <p>Køn: {team.gender}</p>
            <p>Aldersgruppe: {team.age_group}</p>

            <CapacityBar
                memberCount={memberCount}
                maxMembers={team.max_members}
            />
        </div>
    );
}
