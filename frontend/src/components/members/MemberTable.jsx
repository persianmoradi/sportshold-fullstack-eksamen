// MemberTable: tabel med medlemmer
import MemberRow from "./MemberRow.jsx";

export default function MemberTable({ members }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Navn</th>
                    <th>Email</th>
                    <th>Køn</th>
                    <th>Fødselsdato</th>
                    <th>Sport</th>
                    <th>Detaljer</th>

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