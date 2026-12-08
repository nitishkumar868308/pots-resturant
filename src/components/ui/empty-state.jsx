
import { UtensilsCrossed } from "lucide-react";
import Button from "./button";

export default function EmptyState({
    title = "Nothing here yet",
    description = "There is currently no data to display.",
    icon: Icon = UtensilsCrossed,
    actionText,
    onAction,
}) {
    return (
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface-soft text-gold">
                <Icon size={34} strokeWidth={1.5} />
            </div>

            <h3 className="mt-6 font-display text-2xl font-semibold">
                {title}
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                {description}
            </p>

            {actionText && onAction && (
                <Button onClick={onAction} className="mt-6">
                    {actionText}
                </Button>
            )}
        </div>
    );
}
