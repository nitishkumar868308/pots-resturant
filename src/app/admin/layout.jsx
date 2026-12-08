import AdminShell from "@/components/admin-shell";

export const metadata = {
    title: "Restaurant Admin | Pots & Kettles",
    robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
    return <AdminShell>{children}</AdminShell>;
}