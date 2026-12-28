// SearchFilterBar: søgefelt + filtre (fx sport, køn)
export default function SearchFilterBar({search, onSearchChange, placeholder = "Søg..." }) {
    return (
        <div className="search">
            <input
            type="text"
            placeholder={placeholder}
            value={search}
            onChange={event => onSearchChange(event.target.value)}
            />
        </div>
    )
}