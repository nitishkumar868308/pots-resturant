
export default function Skeleton({
    className = "",
    rounded = "rounded-lg",
}) {
    return (
        <div
            aria-hidden="true"
            className={`animate-pulse bg-surface-soft ${rounded} ${className}`}
        />
    );
}

export function MenuCardSkeleton() {
    return (
        <div className="overflow-hidden rounded-2xl border border-main bg-surface">
            <Skeleton className="h-64 w-full" rounded="rounded-none" />

            <div className="space-y-4 p-5">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />

                <div className="flex items-center justify-between pt-2">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-10 w-28" />
                </div>
            </div>
        </div>
    );
}
