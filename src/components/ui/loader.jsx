
import { LoaderCircle } from "lucide-react";

export default function Loader({
    size = 28,
    text = "",
    className = "",
}) {
    return (
        <div
            className={`flex items-center justify-center gap-3 ${className}`}
            role="status"
            aria-live="polite"
        >
            <LoaderCircle
                size={size}
                className="animate-spin text-gold"
            />

            {text && (
                <span className="text-sm text-muted">{text}</span>
            )}

            <span className="sr-only">{text || "Loading..."}</span>
        </div>
    );
}
