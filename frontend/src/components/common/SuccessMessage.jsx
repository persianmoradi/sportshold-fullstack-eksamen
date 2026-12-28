// SuccessMessage: viser at en handling lykkedes (fx medlem tilføjet)
import { useEffect, useRef } from "react";

export default function SuccessMessage({ message }) {
    const ref = useRef(null);

    useEffect(() => {
        if (message) {
            ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }, [message]);

    if (!message) {
        return null;
    }

    return (
        <p ref={ref} role="status" className="message success">{message}</p>
    );
}
