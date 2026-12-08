"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard, Utensils, ShoppingBag, CalendarDays,
    Users, MessageSquare, Settings, LogOut, ExternalLink,
    Menu as MenuIcon, X, ChevronRight
} from "lucide-react";
import { useState } from "react";

const links = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/menu", label: "Menu Management", icon: Utensils },
    { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
    { href: "/admin/reservations", label: "Reservations", icon: CalendarDays },
    { href: "/admin/customers", label: "Customers", icon: Users },
    { href: "/admin/messages", label: "Messages", icon: MessageSquare },
    { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminShell({ children }) {
    const pathname = usePathname();
    const router = useRouter();
    const [mobileOpen, setMobileOpen] = useState(false);

    const logout = () => {
        localStorage.removeItem("pk-admin-auth");
        router.push("/admin/login");
    };

    return (
        <div className="min-h-screen bg-[#f5f3ee] text-[#29251f]">
            {mobileOpen && (
                <button
                    aria-label="Close menu"
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#211f1b] text-white transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
                <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
                    <Link href="/admin" className="font-display text-2xl">Pots <span className="text-[#d5b36f]">&</span> Kettles</Link>
                    <button onClick={() => setMobileOpen(false)} className="lg:hidden"><X /></button>
                </div>

                <div className="px-6 py-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#c5a15b]">Management</p>
                    <p className="mt-2 text-sm text-white/50">Restaurant Admin Panel</p>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto px-3">
                    {links.map(({ href, label, icon: Icon }) => {
                        const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${active ? "bg-[#c5a15b] font-semibold text-[#211f1b]" : "text-white/65 hover:bg-white/10 hover:text-white"}`}
                            >
                                <Icon size={18} /> {label}
                                {active && <ChevronRight className="ml-auto" size={16} />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="space-y-2 border-t border-white/10 p-4">
                    <Link href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 hover:bg-white/10 hover:text-white">
                        <ExternalLink size={17} /> View Website
                    </Link>
                    <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-300 hover:bg-red-500/10">
                        <LogOut size={17} /> Logout
                    </button>
                </div>
            </aside>

            <div className="min-h-screen lg:pl-[270px]">
                <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#e5dfd4] bg-white/90 px-5 backdrop-blur md:px-8">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"><MenuIcon /></button>
                        <div>
                            <p className="font-semibold">Restaurant Overview</p>
                            <p className="text-xs text-gray-500">Manage your restaurant</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-semibold">Administrator</p>
                            <p className="text-xs text-gray-500">Pots & Kettles</p>
                        </div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#29251f] font-display text-lg text-[#e1c58a]">P</div>
                    </div>
                </header>

                <main className="p-5 md:p-8">{children}</main>
            </div>
        </div>
    );
}