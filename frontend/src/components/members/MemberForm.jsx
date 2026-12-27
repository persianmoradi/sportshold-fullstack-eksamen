// MemberForm: form til både opret og rediger medlem
import { useState } from "react";

export default function MemberForm ({onSubmit, submitLabel, teams, sports, initialValues, isEdit = false}) {


    const [name, setName] = useState(initialValues?.name ?? "");
    const [email, setEmail] = useState(initialValues?.email ?? "");
    const [birthDate, setBirthDate] = useState(initialValues?.birth_date ?? "");
    const [gender,setGender] = useState(initialValues?.gender ?? "female");
    const [sportId, setSportId] = useState ("");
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
                <label>Fødselsdato</label>
                <input 
                type="date"
                value={birthDate}
                onChange={event => setBirthDate(event.target.value)}
                required
                />
            </div>
            
            <div>
                <label>Køn</label>
                <select
                value={gender}
                onChange={event => setGender(event.target.value)}
                >
                    <option value="female">Kvinde</option>
                    <option value="male">Mand</option>
                </select>
            </div>

            {!isEdit && (
            <>
             <div>
                <label>Sport</label>
                <select
                    value={sportId} onChange={event => {
                     setSportId(event.target.value);
                     setTeamId("");
                    }}
                required >
                <option value="">Vælg sport</option>
                    {sports.map(sport => (
                        <option key={sport.id} value={sport.id}>{sport.name}</option>
                    ))}
               </select>
            </div>



            <div>
                <label>Hold</label>
                <select
                value={teamId} onChange={event => setTeamId(event.target.value)}
                required >
                    
                <option value="">Vælg et hold</option>
                        {teams
                        .filter(team => team.sports_id === Number(sportId))

                        .map(team => (
                        <option key={team.id} value={team.id}>{team.name}</option>
                    ))}
               </select>
            </div>
            </>
            )}
            <button type="submit">{submitLabel}</button>
        </form>
    )
}