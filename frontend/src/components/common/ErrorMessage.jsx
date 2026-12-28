// ErrorMessage: viser fejl fra backend (fx regelbrud)
import { useEffect, useRef } from "react";

export default function ErrorMessage({ message }) {
    const ref = useRef(null);

    // Scroller beskeden ind i billedet, så man ikke skal rulle op for at se den
    useEffect(() => {
        if (message) {
            ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }, [message]);

    if (!message) {
        return null;
    }

    return (
        <p ref={ref} role="alert" className="message error">{message}</p>
    );
}
