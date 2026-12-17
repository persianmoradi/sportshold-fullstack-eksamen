// MemberForm: form til både opret og rediger medlem
import { useState } from "react";

export default function MemberForm ({onSubmit, submitLabel, teams}) {


    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [gender,setGender] = useState("female");
    const [teamId, setTeamId] = useState ("");


    function handleSubmit(event) {
        event.preventDefault();

        const member = {
            name: name,
            email: email,
            birth_date: birthDate,
            gender: gender,
            team_id: Number (teamId)
        };

        onSubmit(member);
    }

 
    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Navn</label>
                <input 
                type="text"
                value={name}
                onChange={event => setName(event.target.value)}
                required
                /> 
            </div>
            <div>
                <label>Email</label>
                <input 
                type="email"
                value={email}
                onChange={event => setEmail(event.target.value)}
                required
                />
            </div>
            
            <div>
                <label>Birthdate</label>
                <input 
                type="date"
                value={birthDate}
                onChange={event => setBirthDate(event.target.value)}
                required
                />
            </div>
            
            <div>
                <label>Gender</label>
                <select
                value={gender}
                onChange={event => setGender(event.target.value)}
                >
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                </select>
            </div>
            
            <div>
                <label>Team</label>
                <select
                value={teamId} onChange={event => setTeamId(event.target.value)}
                required >
                <option value="">Choose a team</option>
                    {teams.map(team => (
                        <option key={team.id} value={team.id}>{team.name}</option>
                    ))}
               </select>
            </div>
            
            <button type="submit">{submitLabel}</button>
        </form>
    )
}