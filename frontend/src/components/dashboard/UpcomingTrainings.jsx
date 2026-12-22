// UpcomingTrainings: de næste træninger
export default function UpcomingTrainings({ trainings, teams, facilities }) {
    const upcoming = trainings
    .filter(training => new Date(training.starts_at) > new Date())
    .sort((a, b) => new Date(a.starts_at) - new Date(b.starts_at))
    .slice(0, 5);

    return (
        <div>
            <h2>Næste træninger</h2>
            <ul>
                {upcoming.map(training => {
                    const team = teams.find(team => team.id === training.team_id);
                    const facility = facilities.find(facility => facility.id === training.facility_id)

                    return (
                        <li key={training.id}>
                            Sport: | {team?.sport_name} - {team?.name}
                            Facility: | {facility?.name} - Start: | {new Date(training.starts_at).toLocaleString("da-DK")}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
