// MemberInfo: detaljer om ét medlem
export default function MemberInfo ({member}) {
    return (
        <div>
            <h2>{member.name}</h2>
            <p>Email: {member.email}</p>
            <p>Fødselsdato: {member.birth_date}</p>
            <p>Køn: {member.gender}</p>
            <p>Sport: {member.sports.join(", ")}</p>
        </div>
    )
}