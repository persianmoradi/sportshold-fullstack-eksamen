// CoachTable: tabel med trænere
import { Link } from "react-router";

export default function CoachTable({ coaches, sports }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Navn</th>
                    <th>Sport</th>
                    <th>Handling</th>
                </tr>
            </thead>
            <tbody>
                {coaches.map(coach => (
                    <tr key={coach.id}>
                        <td>{coach.name}</td>
                        <td>{sports.find(sport => sport.id === coach.sports_id)?.name}</td>
                        <td><Link className="button" to={`/coaches/${coach.id}/edit`}>Rediger</Link></td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
