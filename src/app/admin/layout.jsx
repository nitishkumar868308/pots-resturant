
import { Suspense } from "react";
import AdminShell from "@/components/admin-shell";

export const metadata = {
    title: "Restaurant Admin | Pots & Kettles",
    robots: {
        index: false,
        follow: false,
    },
};

function AdminLoading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-main">
            <div className="text-center">
                <div className="w-9 h-9 border-2 border-[#bd9957] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-muted text-sm">Loading admin panel...</p>
            </div>
        </div>
    );
}

export default function AdminLayout({ children }) {
    return (
        <Suspense fallback={<AdminLoading />}>
            <AdminShell>{children}</AdminShell>
        </Suspense>
    );
}
