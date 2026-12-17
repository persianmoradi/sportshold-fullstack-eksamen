// MemberRow: én række i MemberTable



export default function MemberRow({ member }) {


    return (
        <tr>
            <td>{member.name}</td>
            <td>{member.email}</td>
            <td>{member.gender}</td>
            <td>{member.birht_date}</td>
            <td>{member.sports_id}</td>
        </tr>
    );
}