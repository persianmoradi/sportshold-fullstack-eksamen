// MemberTeams: hold medlemmet er på (many-to-many)
export default function MemberTeams ({teams, coaches}) {
    return (
        <div>
            <h3>Hold</h3>
             {teams.length === 0 && <p> Ikke på nogen hold</p> }

            <ul>
                  {teams.map(team => {
                    const coach = coaches.find( c => c.id === team.coach_id);
                    return (
                    
                  <p key={team.id}>{team.name} - Træner: {coach?.name}</p>
            
                )})}

            </ul>
        </div>
    )
}