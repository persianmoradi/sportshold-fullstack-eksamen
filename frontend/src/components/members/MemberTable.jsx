// MemberTable: tabel med medlemmer
import MemberRow from "./MemberRow.jsx";

export default function MemberTable({ members }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Navn</th>
                    <th>Email</th>
                    <th>Gender</th>
                    <th>Birthdate</th>
                    <th>Sport</th>

                </tr>
            </thead>
            <tbody>
              {members.map(member => (
               <MemberRow key={member.id} member={member} /> 
              ))}
            </tbody>
        </table>
    );
}