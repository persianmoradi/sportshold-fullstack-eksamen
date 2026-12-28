// CoachForm: form til både opret og rediger træner
import { useState } from "react";
import Select from "../common/Select.jsx";

export default function CoachForm({ onSubmit, submitLabel, sports, initialValues }) {
    const [name, setName] = useState(initialValues?.name ?? "");
    const [sportId, setSportId] = useState(initialValues?.sports_id ?? "");

    function handleSubmit(event) {
        event.preventDefault();

        onSubmit({
            name: name,
            sports_id: Number(sportId)
        });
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

            <Select
                label="Sport"
                value={sportId}
                onChange={event => setSportId(event.target.value)}
                options={sports.map(sport => ({ value: sport.id, label: sport.name }))}
                placeholder="Vælg sport"
                required
            />

            <button type="submit">{submitLabel}</button>
        </form>
    );
}
