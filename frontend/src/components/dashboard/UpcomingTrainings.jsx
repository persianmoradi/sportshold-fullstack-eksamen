// UpcomingTrainings: de næste træninger
export default function UpcomingTrainings({ trainings, teams, facilities }) {
    const upcoming = trainings
    .filter(training => new Date(training.starts_at) > new Date())
    .sort((a, b) => new Date(a.starts_at) - new Date(b.starts_at))
    .slice(0, 5);

    return (
        <div className="upcoming">
            <h2>Næste træninger</h2>

            {upcoming.length === 0 ? (
                <p>Ingen kommende træninger</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Hold</th>
                            <th>Sted</th>
                            <th>Start</th>
                        </tr>
                    </thead>
                    <tbody>
                        {upcoming.map(training => {
                            const team = teams.find(team => team.id === training.team_id);
                            const facility = facilities.find(facility => facility.id === training.facility_id);

                            return (
                                <tr key={training.id}>
                                    <td>{team?.sport_name} - {team?.name}</td>
                                    <td>{facility?.name}</td>
                                    <td>{new Date(training.starts_at).toLocaleString("da-DK")}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            )}
        </div>
    );
}
