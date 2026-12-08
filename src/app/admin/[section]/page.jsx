"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Plus, Pencil, Trash2, Search, X, Save, Eye,
    CheckCircle2, XCircle, Package, CalendarDays,
    MessageSquare, Users, Utensils, Settings as SettingsIcon
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
    getMenu, saveMenu, getOrders, saveOrders,
    getReservations, saveReservations, getCustomers,
    getMessages, money
} from "@/lib/restaurant-store";

const menuSchema = Yup.object({
    name: Yup.string().min(2).required("Dish name is required"),
    category: Yup.string().required("Select a category"),
    description: Yup.string().min(5).required("Description is required"),
    price: Yup.number().positive("Price must be greater than zero").required("Price is required"),
    image: Yup.string().url("Enter a valid image URL").required("Image is required"),
});

const emptyDish = {
    name: "",
    category: "Starters",
    description: "",
    price: "",
    image: "",
    tag: "",
    vegetarian: true,
    available: true,
};

const titles = {
    menu: "Menu Management",
    orders: "Orders Management",
    reservations: "Reservations Management",
    customers: "Customers",
    messages: "Contact Messages",
    settings: "Restaurant Settings",
};

function SectionTitle({ title, subtitle }) {
    return (
        <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a78342]">Pots & Kettles Admin</p>
            <h1 className="mt-2 font-display text-4xl">{title}</h1>
            <p className="mt-2 text-sm text-gray-500">{subtitle}</p>
        </div>
    );
}

function Status({ children }) {
    const value = String(children || "").toLowerCase();
    const style = value.includes("cancel") || value.includes("reject")
        ? "bg-red-50 text-red-600"
        : value.includes("confirm") || value.includes("complete") || value.includes("delivered")
            ? "bg-green-50 text-green-700"
            : "bg-amber-50 text-amber-700";

    return <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${style}`}>{children}</span>;
}

function AdminInput({ label, name, type = "text", placeholder }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">{label}</label>
            <Field name={name} type={type} placeholder={placeholder} className="w-full rounded-xl border border-[#e5dfd4] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#bd9957]" />
            <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-500" />
        </div>
    );
}


function AdminModal({ open, onClose, title, children, maxWidth = "max-w-2xl" }) {
    useEffect(() => {
        if (!open) return;

        const handleEscape = (event) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
                    />

                    <div className="fixed inset-0 z-[201] flex items-center justify-center overflow-y-auto p-4">
                        <motion.div
                            initial={{ opacity: 0, y: 25, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.97 }}
                            transition={{ duration: 0.22 }}
                            className={`my-auto w-full ${maxWidth} overflow-hidden rounded-2xl bg-white shadow-2xl`}
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="flex items-center justify-between border-b border-[#eee9e0] px-6 py-5">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a78342]">
                                        Pots & Kettles
                                    </p>
                                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#29251f]">
                                        {title}
                                    </h2>
                                </div>

                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="rounded-full bg-gray-100 p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                                    aria-label="Close modal"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            <div className="max-h-[75vh] overflow-y-auto p-6">
                                {children}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}

function MenuManagement() {
    const [items, setItems] = useState([]);
    const [editing, setEditing] = useState(null);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    useEffect(() => {
        setItems(getMenu());
    }, []);

    const openNew = () => {
        setEditing(null);
        setShowForm(true);
    };

    const openEdit = (item) => {
        setEditing(item);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setEditing(null);
    };

    const remove = () => {
        if (!deleteTarget) return;

        const updated = items.filter(
            (item) => item.id !== deleteTarget.id
        );

        setItems(updated);
        saveMenu(updated);
        setDeleteTarget(null);
        toast.success("Dish deleted successfully");
    };

    const toggleAvailability = (id) => {
        const updated = items.map((item) =>
            item.id === id
                ? {
                    ...item,
                    available: item.available === false,
                }
                : item
        );

        setItems(updated);
        saveMenu(updated);
        toast.success("Availability updated");
    };

    const filtered = items.filter((item) =>
        `${item.name} ${item.category}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div>
            {/* Toolbar */}

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="relative min-w-[220px] flex-1 md:max-w-sm">
                    <Search
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        size={17}
                    />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search dishes..."
                        className="w-full rounded-xl border border-[#e5dfd4] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#bd9957]"
                    />
                </div>

                <button
                    onClick={openNew}
                    className="rounded-full bg-[#29251f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#bd9957]"
                >
                    <Plus className="mr-2 inline" size={17} />
                    Add New Dish
                </button>
            </div>

            {/* Menu Table */}

            <div className="overflow-hidden rounded-2xl border border-[#e5dfd4] bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                        <thead className="bg-[#f8f6f1] text-xs uppercase tracking-wider text-gray-500">
                            <tr>
                                <th className="p-4">Dish</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Availability</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#eee9e0]">
                            {filtered.map((item) => (
                                <tr key={item.id} className="transition hover:bg-[#fcfbf8]">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-12 w-12 rounded-lg object-cover"
                                            />

                                            <div>
                                                <p className="font-semibold text-[#29251f]">
                                                    {item.name}
                                                </p>

                                                <p className="mt-1 text-xs text-gray-400">
                                                    {item.tag || "No label"}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="p-4 text-gray-500">
                                        {item.category}
                                    </td>

                                    <td className="p-4 font-semibold">
                                        {money(item.price)}
                                    </td>

                                    <td className="p-4">
                                        <button
                                            onClick={() => toggleAvailability(item.id)}
                                        >
                                            <Status>
                                                {item.available === false
                                                    ? "Unavailable"
                                                    : "Available"}
                                            </Status>
                                        </button>
                                    </td>

                                    <td className="p-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => openEdit(item)}
                                                title="Edit dish"
                                                className="rounded-lg bg-amber-50 p-2 text-amber-700 transition hover:bg-amber-100"
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button
                                                onClick={() => setDeleteTarget(item)}
                                                title="Delete dish"
                                                className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <p className="p-10 text-center text-sm text-gray-400">
                        No menu items found.
                    </p>
                )}
            </div>

            {/* Add / Edit Modal */}

            <AdminModal
                open={showForm}
                onClose={closeForm}
                title={editing ? "Edit Dish" : "Add New Dish"}
            >
                <Formik
                    enableReinitialize
                    initialValues={
                        editing
                            ? { ...emptyDish, ...editing }
                            : emptyDish
                    }
                    validationSchema={menuSchema}
                    onSubmit={(values, { resetForm }) => {
                        const updated = editing
                            ? items.map((item) =>
                                item.id === editing.id
                                    ? {
                                        ...values,
                                        id: editing.id,
                                        price: Number(values.price),
                                    }
                                    : item
                            )
                            : [
                                {
                                    ...values,
                                    id: Date.now(),
                                    price: Number(values.price),
                                },
                                ...items,
                            ];

                        setItems(updated);
                        saveMenu(updated);

                        toast.success(
                            editing
                                ? "Dish updated successfully"
                                : "New dish added successfully"
                        );

                        resetForm();
                        closeForm();
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="grid gap-5 md:grid-cols-2">
                            <AdminInput
                                name="name"
                                label="Dish Name"
                                placeholder="e.g. Truffle Pasta"
                            />

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Category
                                </label>

                                <Field
                                    as="select"
                                    name="category"
                                    className="w-full rounded-xl border border-[#e5dfd4] bg-white px-4 py-3 text-sm outline-none focus:border-[#bd9957]"
                                >
                                    {[
                                        "Starters",
                                        "Main Course",
                                        "Pasta",
                                        "Desserts",
                                        "Beverages",
                                    ].map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </Field>

                                <ErrorMessage
                                    name="category"
                                    component="p"
                                    className="mt-1 text-xs text-red-500"
                                />
                            </div>

                            <AdminInput
                                name="price"
                                label="Price (INR)"
                                type="number"
                                placeholder="599"
                            />

                            <AdminInput
                                name="tag"
                                label="Label (Optional)"
                                placeholder="Popular / Chef's Special"
                            />

                            <div className="md:col-span-2">
                                <AdminInput
                                    name="image"
                                    label="Image URL"
                                    placeholder="https://images.unsplash.com/..."
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Description
                                </label>

                                <Field
                                    as="textarea"
                                    rows="3"
                                    name="description"
                                    placeholder="Describe this dish..."
                                    className="w-full rounded-xl border border-[#e5dfd4] px-4 py-3 text-sm outline-none focus:border-[#bd9957]"
                                />

                                <ErrorMessage
                                    name="description"
                                    component="p"
                                    className="mt-1 text-xs text-red-500"
                                />
                            </div>

                            <div className="flex flex-wrap gap-6 md:col-span-2">
                                <label className="flex items-center gap-2 text-sm text-gray-700">
                                    <Field
                                        type="checkbox"
                                        name="vegetarian"
                                        className="h-4 w-4 accent-[#bd9957]"
                                    />
                                    Vegetarian
                                </label>

                                <label className="flex items-center gap-2 text-sm text-gray-700">
                                    <Field
                                        type="checkbox"
                                        name="available"
                                        className="h-4 w-4 accent-[#bd9957]"
                                    />
                                    Available
                                </label>
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t border-[#eee9e0] pt-5 sm:flex-row sm:justify-end md:col-span-2">
                                <button
                                    type="button"
                                    onClick={closeForm}
                                    className="rounded-full border border-[#ddd5c8] px-7 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="rounded-full bg-[#29251f] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#bd9957] disabled:opacity-50"
                                >
                                    <Save className="mr-2 inline" size={16} />
                                    {editing ? "Update Dish" : "Save Dish"}
                                </button>
                            </div>
                        </Form>
                    )}
                </Formik>
            </AdminModal>

            {/* Delete Confirmation Modal */}

            <AdminModal
                open={Boolean(deleteTarget)}
                onClose={() => setDeleteTarget(null)}
                title="Delete Dish?"
                maxWidth="max-w-md"
            >
                <div className="text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
                        <Trash2 size={28} />
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-[#29251f]">
                        Are you sure?
                    </h3>

                    <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
                        You are about to delete{" "}
                        <span className="font-semibold text-[#29251f]">
                            {deleteTarget?.name}
                        </span>
                        . This action cannot be undone.
                    </p>

                    <div className="mt-7 flex gap-3">
                        <button
                            onClick={() => setDeleteTarget(null)}
                            className="flex-1 rounded-full border border-[#ddd5c8] px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={remove}
                            className="flex-1 rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                            <Trash2 className="mr-2 inline" size={16} />
                            Delete Dish
                        </button>
                    </div>
                </div>
            </AdminModal>
        </div>
    );
}


function OrdersManagement() {
    const [orders, setOrders] = useState([]);

    useEffect(() => setOrders(getOrders()), []);

    const updateStatus = (id, status) => {
        const updated = orders.map((order) => order.id === id ? { ...order, status } : order);
        setOrders(updated);
        saveOrders(updated);
        toast.success("Order status updated");
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-[#e5dfd4] bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left text-sm">
                    <thead className="bg-[#f8f6f1] text-xs uppercase tracking-wider text-gray-500"><tr><th className="p-4">Order</th><th className="p-4">Customer</th><th className="p-4">Items</th><th className="p-4">Total</th><th className="p-4">Status</th><th className="p-4">Update Status</th></tr></thead>
                    <tbody className="divide-y divide-[#eee9e0]">
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td className="p-4 font-semibold">{order.id}<p className="mt-1 text-xs font-normal text-gray-400">{new Date(order.date).toLocaleDateString("en-IN")}</p></td>
                                <td className="p-4">{order.name}<p className="mt-1 text-xs text-gray-400">{order.phone}</p></td>
                                <td className="p-4 text-gray-500">{order.items?.map((item) => `${item.name} ×${item.quantity}`).join(", ")}</td>
                                <td className="p-4 font-semibold">{money(order.total)}</td>
                                <td className="p-4"><Status>{order.status}</Status></td>
                                <td className="p-4"><select value={order.status} onChange={(e) => updateStatus(order.id, e.target.value)} className="rounded-lg border border-[#e5dfd4] bg-white px-3 py-2 text-xs"><option>Received</option><option>Preparing</option><option>Ready</option><option>Completed</option><option>Cancelled</option></select></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {orders.length === 0 && <p className="p-10 text-center text-sm text-gray-400">No orders received yet.</p>}
        </div>
    );
}

function ReservationsManagement() {
    const [items, setItems] = useState([]);

    useEffect(() => setItems(getReservations()), []);

    const update = (id, status) => {
        const updated = items.map((item) => item.id === id ? { ...item, status } : item);
        setItems(updated);
        saveReservations(updated);
        toast.success(`Reservation ${status.toLowerCase()}`);
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-[#e5dfd4] bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left text-sm">
                    <thead className="bg-[#f8f6f1] text-xs uppercase tracking-wider text-gray-500"><tr><th className="p-4">Guest</th><th className="p-4">Date & Time</th><th className="p-4">Guests</th><th className="p-4">Occasion</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr></thead>
                    <tbody className="divide-y divide-[#eee9e0]">
                        {items.map((item) => (
                            <tr key={item.id}>
                                <td className="p-4 font-semibold">{item.name}<p className="mt-1 text-xs font-normal text-gray-400">{item.phone}</p></td>
                                <td className="p-4">{item.date}<p className="mt-1 text-xs text-gray-400">{item.time}</p></td>
                                <td className="p-4">{item.guests}</td>
                                <td className="p-4 text-gray-500">{item.occasion || "—"}</td>
                                <td className="p-4"><Status>{item.status}</Status></td>
                                <td className="p-4"><div className="flex gap-2"><button onClick={() => update(item.id, "Confirmed")} title="Confirm" className="rounded-lg bg-green-50 p-2 text-green-700"><CheckCircle2 size={17} /></button><button onClick={() => update(item.id, "Cancelled")} title="Cancel" className="rounded-lg bg-red-50 p-2 text-red-600"><XCircle size={17} /></button></div></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {items.length === 0 && <p className="p-10 text-center text-sm text-gray-400">No reservations yet.</p>}
        </div>
    );
}

function CustomersManagement() {
    const [customers, setCustomers] = useState([]);

    useEffect(() => setCustomers(getCustomers()), []);

    return (
        <div className="overflow-hidden rounded-2xl border border-[#e5dfd4] bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="bg-[#f8f6f1] text-xs uppercase tracking-wider text-gray-500"><tr><th className="p-4">Customer</th><th className="p-4">Phone</th><th className="p-4">Email</th><th className="p-4">Joined</th></tr></thead>
                    <tbody className="divide-y divide-[#eee9e0]">
                        {customers.map((customer, index) => (
                            <tr key={customer.email || index}>
                                <td className="p-4 font-semibold">{customer.name}</td><td className="p-4">{customer.phone}</td><td className="p-4">{customer.email}</td><td className="p-4 text-gray-500">{customer.joinedAt ? new Date(customer.joinedAt).toLocaleDateString("en-IN") : "—"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {customers.length === 0 && <p className="p-10 text-center text-sm text-gray-400">Customer details will appear after demo orders are placed.</p>}
        </div>
    );
}

function MessagesManagement() {
    const [messages, setMessages] = useState([]);

    useEffect(() => setMessages(getMessages()), []);

    const markRead = (id) => {
        const updated = messages.map((message) => message.id === id ? { ...message, status: "Read" } : message);
        setMessages(updated);
        localStorage.setItem("pk-messages", JSON.stringify(updated));
        toast.success("Message marked as read");
    };

    return (
        <div className="space-y-4">
            {messages.map((message) => (
                <article key={message.id} className="rounded-2xl border border-[#e5dfd4] bg-white p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div><h3 className="font-semibold">{message.name}</h3><p className="mt-1 text-xs text-gray-500">{message.email} · {message.phone}</p></div>
                        <div className="flex items-center gap-3"><Status>{message.status}</Status><button onClick={() => markRead(message.id)} className="rounded-lg bg-[#f5f0e6] p-2 text-[#987338]"><Eye size={17} /></button></div>
                    </div>
                    <p className="mt-4 text-sm font-semibold">{message.subject}</p>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-gray-600">{message.message}</p>
                    <p className="mt-4 text-xs text-gray-400">{new Date(message.date).toLocaleString("en-IN")}</p>
                </article>
            ))}
            {messages.length === 0 && <div className="rounded-2xl border border-[#e5dfd4] bg-white p-10 text-center text-sm text-gray-400">No messages received yet.</div>}
        </div>
    );
}

function RestaurantSettings() {
    const [settings, setSettings] = useState({
        name: "Pots & Kettles",
        email: "hello@potsandkettles.com",
        phone: "",
        address: "",
        opening: "12:00 PM",
        closing: "11:00 PM",
        instagram: "",
        facebook: "",
        description: "A fine dining experience with thoughtfully prepared dishes and warm hospitality.",
    });

    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem("pk-settings") || "null");
            if (saved) setSettings((current) => ({ ...current, ...saved }));
        } catch { }
    }, []);

    const update = (key, value) => setSettings((current) => ({ ...current, [key]: value }));

    const save = (e) => {
        e.preventDefault();
        localStorage.setItem("pk-settings", JSON.stringify(settings));
        toast.success("Restaurant settings saved");
    };

    return (
        <form onSubmit={save} className="max-w-3xl space-y-6 rounded-2xl border border-[#e5dfd4] bg-white p-6 md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
                {[
                    ["name", "Restaurant Name"], ["email", "Contact Email"],
                    ["phone", "Phone Number"], ["address", "Restaurant Address"],
                    ["opening", "Opening Time"], ["closing", "Closing Time"],
                    ["instagram", "Instagram URL"], ["facebook", "Facebook URL"],
                ].map(([key, label]) => (
                    <div key={key}>
                        <label className="mb-2 block text-sm font-semibold">{label}</label>
                        <input value={settings[key]} onChange={(e) => update(key, e.target.value)} className="w-full rounded-xl border border-[#e5dfd4] px-4 py-3 text-sm outline-none focus:border-[#bd9957]" />
                    </div>
                ))}
            </div>
            <div>
                <label className="mb-2 block text-sm font-semibold">Restaurant Description</label>
                <textarea rows="4" value={settings.description} onChange={(e) => update("description", e.target.value)} className="w-full rounded-xl border border-[#e5dfd4] px-4 py-3 text-sm outline-none focus:border-[#bd9957]" />
            </div>
            <button className="rounded-full bg-[#29251f] px-7 py-3 font-semibold text-white hover:bg-[#bd9957]"><Save className="mr-2 inline" size={16} /> Save Settings</button>
        </form>
    );
}

export default function AdminSectionPage() {
    const params = useParams();
    const section = params.section;

    const config = {
        menu: {
            subtitle: "Add, edit and manage your restaurant dishes.",
            component: <MenuManagement />,
        },
        orders: {
            subtitle: "View incoming orders and update their progress.",
            component: <OrdersManagement />,
        },
        reservations: {
            subtitle: "Review guest requests and manage table bookings.",
            component: <ReservationsManagement />,
        },
        customers: {
            subtitle: "View customers who have placed demo orders.",
            component: <CustomersManagement />,
        },
        messages: {
            subtitle: "Read and review messages sent through the contact form.",
            component: <MessagesManagement />,
        },
        settings: {
            subtitle: "Update your restaurant contact and basic information.",
            component: <RestaurantSettings />,
        },
    };

    const current = config[section];

    if (!current) {
        return <div className="rounded-2xl bg-white p-10 text-center">Page not found.</div>;
    }

    return (
        <div className="mx-auto max-w-7xl">
            <SectionTitle title={titles[section]} subtitle={current.subtitle} />
            {current.component}
        </div>
    );
}