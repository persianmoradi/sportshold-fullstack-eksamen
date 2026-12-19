// SearchFilterBar: søgefelt + filtre (fx sport, køn)
export default function SearchFilterBar({search, onSearchChange }) {
    return (
        <div>
            <input
            type="text"
            placeholder="Søg efter navn..."
            value={search}
            onChange={event => onSearchChange(event.target.value)}
            />
        </div>
    )
}