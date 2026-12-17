// CapacityBar: viser antal medlemmer / max_members

export default function CapacityBar({ memberCount, maxMembers }) {
    const percentage = (memberCount / maxMembers) * 100;

    return (
        <div>
            <p>Kapacitet: {memberCount} / {maxMembers}</p>

            <progress
                value={memberCount}
                max={maxMembers}
            />

            <p>{Math.round(percentage)}% fyldt</p>

            {memberCount >= maxMembers && (
                <p>Holet er fyldt op</p>
            )}
        </div>
    );
}