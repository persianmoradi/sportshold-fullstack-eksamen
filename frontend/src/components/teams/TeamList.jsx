// TeamList: liste/grid af TeamCards

import TeamCard from "./TeamCard.jsx";

export default function TeamList({ teams }) {
    return (
        <div className="team-grid">
            {teams.map(team => (
                <TeamCard
                    key={team.id}
                    team={team}
                    memberCount={team.member_count}
                />
            ))}
        </div>
    );
}