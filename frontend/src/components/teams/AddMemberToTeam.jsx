// AddMemberToTeam: tilføj medlem til hold (backend tjekker regler)

import { useState } from "react";
import Select from "../common/Select.jsx";

export default function AddMemberToTeam({
    availableMembers,
    onAdd
}) {
    const [memberId, setMemberId] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        if (!memberId) {
            return;
        }

        const success = await onAdd(Number(memberId));

        if (success) {
            setMemberId("");
        }
    }

    return (
        <div>
            <h2>Tilføj medlem til hold</h2>

            <form onSubmit={handleSubmit}>

                <Select
                    label="Medlem"
                    value={memberId}
                    onChange={event => setMemberId(event.target.value)}
                    options={availableMembers.map(member => ({
                        value: member.id,
                        label: member.name
                    }))}
                    placeholder="Vælg medlem"
                    required
                />

                <button type="submit" disabled={!memberId}>
                    Tilføj medlem
                </button>

            </form>
        </div>
    );
}
