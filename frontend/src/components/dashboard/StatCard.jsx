// StatCard: ét nøgletal (fx antal medlemmer)
export default function StatCard({ title, value }) {
    return (
        <div className="stat-card">
            <h2>{title}</h2>
            <p>{value}</p>
        </div>
    );
}
