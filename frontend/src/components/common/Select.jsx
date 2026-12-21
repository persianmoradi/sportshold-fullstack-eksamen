// Select: genbrugelig dropdown (sport, træner, anlæg, hold)

export default function Select({
    label,
    value,
    onChange,
    options,
    placeholder = "Vælg en mulighed",
    required = false,
    disabled = false
}) {
    return (
        <div>
            <label>{label}</label>

            <select
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
            >
                <option value="">{placeholder}</option>

                {options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
