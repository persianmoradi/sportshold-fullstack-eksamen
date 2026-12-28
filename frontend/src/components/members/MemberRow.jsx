// MemberRow: én række i MemberTable
import { Link } from "react-router";



export default function MemberRow({ member }) {


    return (
        <tr>
            <td>{member.name}</td>
            <td>{member.email}</td>
            <td>{member.gender}</td>
            <td>{member.birth_date}</td>
            <td>{member.sports.join(", ")}</td>
            <td><Link className="button" to={`/members/${member.id}`}>Se mere</Link> </td>
        </tr>
    );
}