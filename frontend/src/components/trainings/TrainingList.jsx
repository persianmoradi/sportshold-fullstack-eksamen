import { Link } from "react-router";

export default function TrainingList({ trainings, teams, facilities }) {
    
    return (
        <table>
            <thead>
                <tr>
                    <th>Hold</th>
                    <th>Sted</th>
                    <th>Start</th>
                    <th>Slut</th>
                    <th></th>
                </tr>
            </thead>

            <tbody>
                {trainings.map(training => {
                
                    const team = teams.find(team => team.id === training.team_id);
                    const facility = facilities.find(facility => facility.id === training.facility_id);

                return (
                    <tr key={training.id}>
                        <td>{team?.sport_name} - {team?.name}</td>
                        <td>{facility?.name}</td>
                        <td>{new Date(training.starts_at).toLocaleString("da-DK")}</td>
                        <td>{new Date(training.ends_at).toLocaleString("da-DK")}</td>
                        
                        <td>
                            <Link className="button" to={`/trainings/${training.id}`}>Se mere</Link>
                        </td>
                    </tr>
                    );
                })}
            </tbody>
        </table>
    );
}