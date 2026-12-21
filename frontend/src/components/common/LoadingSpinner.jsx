// LoadingSpinner: vises mens data hentes

import "./LoadingSpinner.css";

export default function LoadingSpinner({
    message = "Indlæser..."
}) {
    return (
        <div className="loading-container" role="status">
            <div className="loading-spinner"></div>
            <p>{message}</p>
        </div>
    );
}
