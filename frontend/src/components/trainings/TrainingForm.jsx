// TrainingForm: opret/rediger træning (hold, anlæg, tid)
  import { useState } from "react";

export default function TrainingForm({ teams, facilities, onSubmit, initialValues, submitLabel = "Opret træning" }) {
    const [teamId, setTeamId] = useState(initialValues?.team_id ?? "");
    const [facilityId, setFacilityId] = useState(initialValues?.facility_id ?? "");
    const [startsAt, setStartsAt] = useState(initialValues?.starts_at.slice(0, 16) ?? "");
    const [endsAt, setEndsAt] = useState(initialValues?.ends_at.slice(0, 16) ?? "");

function handleSubmit(event) {
    event.preventDefault();

    onSubmit({
        team_id: Number(teamId),
        facility_id: Number(facilityId),
        starts_at: startsAt,
        ends_at: endsAt
    });
}

return (
    <form onSubmit={handleSubmit}>
        <div>
            <label>Hold</label>
            <select value={teamId} onChange={event => setTeamId(event.target.value)} required>
                <option value="">Vælg hold</option>
                {teams.map(team => (
                    <option key={team.id} value={team.id}>
                        {team.sport_name} - {team.name}
                    </option>
                ))}
            </select>
        </div>

        <div>
            <label>Anlæg</label>
            <select value={facilityId} onChange={event => setFacilityId(event.target.value)} required>
                <option value="">Vælg anlæg</option>
                {facilities.map(facility => (
                    <option key={facility.id} value={facility.id}>
                        {facility.name}
                    </option>
                ))}
            </select>
        </div>

        <div>
            <label>Start</label>
            <input type="datetime-local" value={startsAt} onChange={event => setStartsAt(event.target.value)} required />
        </div>

        <div>
            <label>Slut</label>
            <input type="datetime-local" value={endsAt} onChange={event => setEndsAt(event.target.value)} required />
        </div>

        <button type="submit">{submitLabel}</button>
    </form>
);
}