// TeamMemberList: medlemmer på holdet + fjern-knap

export default function TeamMemberList({ members, onRemove }) {

    if (members.length === 0) {
        return <p>Der er ingen medlemmer på holdet.</p>;
    }

    return (
        <div>
            <h2>Medlemmer ({members.length})</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Navn</th>
                        <th>Email</th>
                        <th>Fødselsdato</th>
                        <th>Handling</th>
                    </tr>
                </thead>

                <tbody>
                    {members.map(member => (
                        <tr key={member.id}>
                            <td>{member.id}</td>
                            <td>{member.name}</td>
                            <td>{member.email}</td>
                            <td>{member.birth_date}</td>
                            <td>
                                <button
                                    onClick={() => onRemove(member.id)}
                                >
                                    Fjern
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
