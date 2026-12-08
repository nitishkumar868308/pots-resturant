"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    IndianRupee, ShoppingBag, CalendarDays, Users,
    ArrowUpRight, Clock3, ChevronRight
} from "lucide-react";
import {
    getOrders, getReservations, getCustomers, money
} from "@/lib/restaurant-store";

export default function AdminDashboard() {
    const [orders, setOrders] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        setOrders(getOrders());
        setReservations(getReservations());
        setCustomers(getCustomers());
    }, []);

    const revenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
    const stats = [
        { title: "Total Revenue", value: money(revenue), icon: IndianRupee, note: "From demo orders" },
        { title: "Total Orders", value: orders.length, icon: ShoppingBag, note: "All placed orders" },
        { title: "Reservations", value: reservations.length, icon: CalendarDays, note: "All table requests" },
        { title: "Customers", value: customers.length, icon: Users, note: "Saved customers" },
    ];

    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a78342]">Overview</p>
                    <h1 className="mt-2 font-display text-4xl">Dashboard</h1>
                    <p className="mt-2 text-sm text-gray-500">Welcome back. Here is what is happening at your restaurant.</p>
                </div>
                <Link href="/admin/menu" className="rounded-full bg-[#29251f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#bd9957]">Manage Menu <ArrowUpRight className="ml-2 inline" size={16} /></Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map(({ title, value, icon: Icon, note }) => (
                    <div key={title} className="rounded-2xl border border-[#e8e2d8] bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">{title}</span>
                            <span className="rounded-xl bg-[#f5f0e6] p-3 text-[#a78342]"><Icon size={20} /></span>
                        </div>
                        <p className="mt-5 text-3xl font-bold">{value}</p>
                        <p className="mt-2 text-xs text-gray-400">{note}</p>
                    </div>
                ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
                <section className="rounded-2xl border border-[#e8e2d8] bg-white">
                    <div className="flex items-center justify-between border-b border-[#eee9e0] p-6">
                        <div><h2 className="font-display text-2xl">Recent Orders</h2><p className="mt-1 text-xs text-gray-500">Latest customer orders</p></div>
                        <Link href="/admin/orders" className="text-sm font-semibold text-[#a78342]">View All <ChevronRight className="inline" size={16} /></Link>
                    </div>
                    {orders.length === 0 ? (
                        <p className="p-8 text-center text-sm text-gray-400">No orders yet.</p>
                    ) : (
                        <div className="divide-y divide-[#eee9e0]">
                            {orders.slice(0, 5).map((order) => (
                                <div key={order.id} className="flex items-center justify-between gap-4 p-5">
                                    <div><p className="text-sm font-semibold">{order.name}</p><p className="mt-1 text-xs text-gray-500">{order.id}</p></div>
                                    <div className="text-right"><p className="text-sm font-bold">{money(order.total)}</p><span className="text-xs text-[#a78342]">{order.status}</span></div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section className="rounded-2xl border border-[#e8e2d8] bg-white">
                    <div className="flex items-center justify-between border-b border-[#eee9e0] p-6">
                        <div><h2 className="font-display text-2xl">Upcoming Requests</h2><p className="mt-1 text-xs text-gray-500">Recent table reservations</p></div>
                        <Link href="/admin/reservations" className="text-sm font-semibold text-[#a78342]">View All <ChevronRight className="inline" size={16} /></Link>
                    </div>
                    {reservations.length === 0 ? (
                        <p className="p-8 text-center text-sm text-gray-400">No reservations yet.</p>
                    ) : (
                        <div className="divide-y divide-[#eee9e0]">
                            {reservations.slice(0, 5).map((item) => (
                                <div key={item.id} className="flex items-center justify-between gap-4 p-5">
                                    <div><p className="text-sm font-semibold">{item.name}</p><p className="mt-1 text-xs text-gray-500">{item.date} · {item.time}</p></div>
                                    <span className="rounded-full bg-[#f5f0e6] px-3 py-1 text-xs font-semibold text-[#987338]">{item.status}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}