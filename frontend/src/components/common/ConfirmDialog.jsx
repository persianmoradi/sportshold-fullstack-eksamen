// ConfirmDialog: "Er du sikker?" før sletning
export default function ConfirmDialog ({message, onConfirm, onCancel}) {


return (
    <div>
        <p>{message}</p>
        <button onClick={onConfirm}>Ja</button>
        <button onClick={onCancel}>Nej</button> 
    </div>
)}