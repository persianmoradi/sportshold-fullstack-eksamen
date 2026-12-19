// ErrorMessage: viser fejl fra backend (fx regelbrud)
export default function ErrorMessage ({message}) {
    if (!message) {
        return null;
    }


    return (
        <p role="alert">{message}</p>
    );
}