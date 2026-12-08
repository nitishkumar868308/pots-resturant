"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
    ArrowRight, CalendarDays, Clock3, MapPin, Phone, Mail,
    Users, Minus, Plus, Trash2, ShoppingBag, CheckCircle2,
    ChefHat, Utensils, Star, Instagram, Send, ChevronRight
} from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import {
    getCart, saveCart, getOrders, saveOrders,
    getReservations, saveReservations, getMessages,
    saveMessages, getCustomers, saveCustomers, money
} from "@/lib/restaurant-store";

const fade = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

function PageHeading({ eyebrow, title, description }) {
    return (
        <div className="mx-auto max-w-3xl px-5 pb-12 pt-16 text-center md:pt-24">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-gold">
                {eyebrow}
            </p>
            <h1 className="font-display text-4xl leading-tight md:text-6xl">{title}</h1>
            {description && (
                <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted">{description}</p>
            )}
        </div>
    );
}

function CustomerLayout({ children }) {
    return (
        <>
            <SiteHeader />
            <main className="min-h-[65vh]">{children}</main>
            <SiteFooter />
        </>
    );
}

const contactSchema = Yup.object({
    name: Yup.string().min(2, "Name is too short").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().min(7, "Enter a valid phone number").required("Phone is required"),
    subject: Yup.string().required("Please select a subject"),
    message: Yup.string().min(10, "Please write at least 10 characters").required("Message is required"),
});

export function AboutPage() {
    return (
        <CustomerLayout>
            <PageHeading
                eyebrow="Our Story"
                title={<>A passion for food, <span className="text-gold">a love for people.</span></>}
                description="At Pots & Kettles, every plate tells a story. We bring together thoughtful ingredients, heartfelt hospitality and memorable dining."
            />

            <section className="section-padding grid items-center gap-12 md:grid-cols-2">
                <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
                    <div className="image-hover overflow-hidden rounded-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=90"
                            alt="Elegant restaurant dining"
                            className="h-[420px] w-full object-cover"
                        />
                    </div>
                </motion.div>
                <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gold">Who We Are</p>
                    <h2 className="font-display text-3xl leading-tight md:text-5xl">
                        More than a meal. A moment worth remembering.
                    </h2>
                    <p className="mt-6 leading-8 text-muted">
                        We believe great dining is about more than what is on the plate.
                        It is about the aroma that welcomes you, the people you share it
                        with and the little details that make an evening special.
                    </p>
                    <p className="mt-4 leading-8 text-muted">
                        Our kitchen celebrates quality ingredients, carefully prepared
                        recipes and a modern approach to familiar favourites.
                    </p>
                    <Link href="/menu" className="gold-button mt-8 inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold">
                        Explore Our Menu <ArrowRight size={17} />
                    </Link>
                </div>
            </section>

            <section className="bg-surface section-padding">
                <div className="mx-auto max-w-6xl text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Our Philosophy</p>
                    <h2 className="mt-3 font-display text-4xl">The things we believe in</h2>
                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {[
                            ["01", "Fresh Ingredients", "Thoughtfully selected ingredients make every dish meaningful."],
                            ["02", "Craft & Creativity", "A balance of technique, imagination and attention to detail."],
                            ["03", "Warm Hospitality", "Every guest deserves to feel welcome, comfortable and valued."],
                        ].map(([number, title, desc]) => (
                            <motion.div key={number} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-2xl border border-main p-8 text-left">
                                <span className="font-display text-4xl text-gold">{number}</span>
                                <h3 className="mt-6 font-display text-2xl">{title}</h3>
                                <p className="mt-3 leading-7 text-muted">{desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </CustomerLayout>
    );
}

const galleryImages = [
    ["https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&q=90", "Fine dining ambience"],
    ["https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&q=90", "Freshly prepared food"],
    ["https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&q=90", "Fresh garden salad"],
    ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&q=90", "Restaurant interior"],
    ["https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=1000&q=90", "Chef's special risotto"],
    ["https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000&q=90", "Dining experience"],
    ["https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1000&q=90", "Handcrafted pasta"],
    ["https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000&q=90", "Chocolate dessert"],
    ["https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=1000&q=90", "Beautifully plated cuisine"],
];

export function GalleryPage() {
    const [selected, setSelected] = useState(null);

    return (
        <CustomerLayout>
            <PageHeading eyebrow="Our Gallery" title="A feast for the eyes." description="Take a glimpse into our food, our space and the moments that make Pots & Kettles special." />
            <section className="section-padding pt-0">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
                    {galleryImages.map(([src, alt], index) => (
                        <motion.button
                            key={src}
                            onClick={() => setSelected(src)}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.04 }}
                            className={`image-hover overflow-hidden rounded-xl text-left ${index === 0 || index === 5 ? "md:row-span-2" : ""}`}
                        >
                            <img src={src} alt={alt} className="h-52 w-full object-cover md:h-full md:min-h-64" />
                        </motion.button>
                    ))}
                </div>
            </section>

            {selected && (
                <div onClick={() => setSelected(null)} className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-5">
                    <button className="absolute right-6 top-5 text-3xl text-white" onClick={() => setSelected(null)}>×</button>
                    <img src={selected} alt="Gallery preview" className="max-h-[85vh] max-w-full rounded-xl object-contain" />
                </div>
            )}
        </CustomerLayout>
    );
}

export function ContactPage() {
    return (
        <CustomerLayout>
            <PageHeading eyebrow="Get In Touch" title="We would love to hear from you." description="Questions, feedback or a special request? Send us a message and our team will get back to you." />
            <section className="section-padding grid gap-10 pt-0 md:grid-cols-[0.8fr_1.2fr]">
                <div className="rounded-2xl bg-[#24211c] p-8 text-white md:p-10">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d5b36f]">Contact Information</p>
                    <h2 className="mt-4 font-display text-3xl">Let's start a conversation.</h2>
                    <div className="mt-10 space-y-8">
                        {[
                            [MapPin, "Visit Us", "Add your restaurant address here"],
                            [Phone, "Call Us", "Add your restaurant phone number"],
                            [Mail, "Email Us", "hello@potsandkettles.com"],
                            [Clock3, "Opening Hours", "Monday – Sunday · 12 PM – 11 PM"],
                        ].map(([Icon, label, value]) => (
                            <div key={label} className="flex gap-4">
                                <div className="rounded-full bg-white/10 p-3 text-[#d5b36f]"><Icon size={20} /></div>
                                <div><p className="font-semibold">{label}</p><p className="mt-1 text-sm text-white/60">{value}</p></div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-10 flex gap-3">
                        <a href="#" aria-label="Instagram" className="rounded-full border border-white/20 p-3 hover:bg-white/10"><FaInstagram /></a>
                        <a href="#" aria-label="Facebook" className="rounded-full border border-white/20 p-3 hover:bg-white/10"><FaFacebookF /></a>
                    </div>
                </div>

                <div className="rounded-2xl border border-main bg-surface p-6 md:p-10">
                    <h2 className="font-display text-3xl">Send us a message</h2>
                    <Formik
                        initialValues={{ name: "", email: "", phone: "", subject: "", message: "" }}
                        validationSchema={contactSchema}
                        onSubmit={(values, { resetForm, setSubmitting }) => {
                            const messages = getMessages();
                            saveMessages([{ ...values, id: Date.now(), date: new Date().toISOString(), status: "New" }, ...messages]);
                            toast.success("Your message has been sent!");
                            resetForm();
                            setSubmitting(false);
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="mt-7 space-y-5">
                                <div className="grid gap-5 md:grid-cols-2">
                                    <FormField name="name" label="Full Name" placeholder="Your name" />
                                    <FormField name="email" label="Email Address" placeholder="you@example.com" />
                                    <FormField name="phone" label="Phone Number" placeholder="+91..." />
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold">Subject</label>
                                        <Field as="select" name="subject" className="w-full rounded-xl border border-main bg-main px-4 py-3 outline-none focus:border-[#bd9957]">
                                            <option value="">Select subject</option>
                                            <option>General Enquiry</option>
                                            <option>Feedback</option>
                                            <option>Private Dining</option>
                                            <option>Other</option>
                                        </Field>
                                        <FieldError name="subject" />
                                    </div>
                                </div>
                                <FormField name="message" label="Your Message" placeholder="How can we help?" textarea />
                                <button disabled={isSubmitting} className="gold-button inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold disabled:opacity-60">
                                    {isSubmitting ? "Sending..." : "Send Message"} <Send size={17} />
                                </button>
                            </Form>
                        )}
                    </Formik>
                </div>
            </section>
        </CustomerLayout>
    );
}

function FormField({ name, label, placeholder, textarea = false, type = "text" }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold">{label}</label>
            <Field
                as={textarea ? "textarea" : "input"}
                type={type}
                name={name}
                placeholder={placeholder}
                rows={textarea ? 5 : undefined}
                className="w-full rounded-xl border border-main bg-main px-4 py-3 outline-none transition focus:border-[#bd9957]"
            />
            <FieldError name={name} />
        </div>
    );
}

function FieldError({ name }) {
    return <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-500" />;
}

const reservationSchema = Yup.object({
    name: Yup.string().min(2).required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().min(7).required("Phone is required"),
    date: Yup.string().required("Choose a date"),
    time: Yup.string().required("Choose a time"),
    guests: Yup.number().min(1).max(20).required("Select guests"),
    occasion: Yup.string(),
    notes: Yup.string(),
});


export function ReservationPage() {
    const [today, setToday] = useState("");

    useEffect(() => {
        const currentDate = new Date();
        const localDate = [
            currentDate.getFullYear(),
            String(currentDate.getMonth() + 1).padStart(2, "0"),
            String(currentDate.getDate()).padStart(2, "0"),
        ].join("-");

        setToday(localDate);
    }, []);


    return (
        <CustomerLayout>
            <PageHeading eyebrow="Reservations" title="Your table is waiting." description="Make your next gathering special. Reserve your table and let us take care of the rest." />
            <section className="section-padding pt-0">
                <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-main bg-surface shadow-xl md:grid-cols-2">
                    <div className="relative min-h-72">
                        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=90" alt="Restaurant dining room" className="absolute inset-0 h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-black/55 p-8 text-white md:p-12">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e1c58a]">A memorable evening</p>
                            <h2 className="mt-5 font-display text-4xl md:text-5xl">Good food. Great company.</h2>
                            <p className="mt-5 max-w-sm leading-7 text-white/75">Tell us when you are coming. We will prepare a warm welcome for you.</p>
                            <div className="mt-10 flex items-center gap-3 text-sm"><Clock3 size={18} /> Daily · 12 PM – 11 PM</div>
                        </div>
                    </div>
                    <div className="p-6 md:p-10">
                        <h2 className="font-display text-3xl">Book a table</h2>
                        <Formik
                            initialValues={{ name: "", email: "", phone: "", date: "", time: "", guests: "2", occasion: "", notes: "" }}
                            validationSchema={reservationSchema}
                            onSubmit={(values, { resetForm }) => {
                                const reservations = getReservations();
                                saveReservations([{ ...values, id: Date.now(), status: "Pending", createdAt: new Date().toISOString() }, ...reservations]);
                                toast.success("Reservation request submitted!");
                                resetForm();
                            }}
                        >
                            {({ isSubmitting }) => (
                                <Form className="mt-6 space-y-4">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <FormField name="name" label="Full Name" placeholder="Your name" />
                                        <FormField name="email" label="Email" placeholder="you@example.com" />
                                        <FormField name="phone" label="Phone" placeholder="+91..." />
                                        <FormField name="date" label="Date" type="date" />
                                        <FormField name="time" label="Preferred Time" type="time" />
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold">Guests</label>
                                            <Field as="select" name="guests" className="w-full rounded-xl border border-main bg-main px-4 py-3">
                                                {Array.from({ length: 20 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? "Guest" : "Guests"}</option>)}
                                            </Field>
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="mb-2 block text-sm font-semibold">Occasion (Optional)</label>
                                            <Field as="select" name="occasion" className="w-full rounded-xl border border-main bg-main px-4 py-3">
                                                <option value="">Select occasion</option>
                                                <option>Birthday</option><option>Anniversary</option><option>Business Meeting</option><option>Family Dinner</option><option>Other</option>
                                            </Field>
                                        </div>
                                    </div>
                                    <FormField name="notes" label="Special Requests (Optional)" placeholder="Any special requirements?" textarea />
                                    <button className="gold-button w-full rounded-full px-6 py-4 font-semibold">Request Reservation <ArrowRight className="ml-2 inline" size={17} /></button>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            </section>
        </CustomerLayout>
    );
}

export function CartPage() {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        setCart(getCart());
        const update = () => setCart(getCart());
        window.addEventListener("pk-cart-updated", update);
        return () => window.removeEventListener("pk-cart-updated", update);
    }, []);

    const updateQty = (id, amount) => {
        const updated = cart
            .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
            .filter((item) => item.quantity > 0);
        setCart(updated);
        saveCart(updated);
    };

    const removeItem = (id) => {
        const updated = cart.filter((item) => item.id !== id);
        setCart(updated);
        saveCart(updated);
        toast.success("Item removed from cart");
    };

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <CustomerLayout>
            <PageHeading eyebrow="Your Selection" title="Your shopping bag." description="Review your dishes before moving to checkout." />
            <section className="section-padding pt-0">
                <div className="mx-auto max-w-5xl">
                    {cart.length === 0 ? (
                        <div className="rounded-3xl border border-main bg-surface px-6 py-16 text-center">
                            <ShoppingBag className="mx-auto text-gold" size={48} />
                            <h2 className="mt-5 font-display text-3xl">Your cart is empty</h2>
                            <p className="mt-3 text-muted">Discover something delicious from our menu.</p>
                            <Link href="/menu" className="gold-button mt-7 inline-flex rounded-full px-8 py-4 font-semibold">Explore Menu</Link>
                        </div>
                    ) : (
                        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
                            <div className="space-y-4">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex gap-4 rounded-2xl border border-main bg-surface p-4">
                                        <img src={item.image} alt={item.name} className="h-24 w-24 rounded-xl object-cover" />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex justify-between gap-2">
                                                <div><h3 className="font-display text-xl">{item.name}</h3><p className="mt-1 text-sm text-muted">{money(item.price)}</p></div>
                                                <button onClick={() => removeItem(item.id)} aria-label="Remove item" className="h-fit rounded-full p-2 text-muted hover:bg-red-50 hover:text-red-500"><Trash2 size={17} /></button>
                                            </div>
                                            <div className="mt-4 flex items-center justify-between">
                                                <div className="flex items-center gap-3 rounded-full border border-main px-3 py-1">
                                                    <button onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity"><Minus size={15} /></button>
                                                    <span className="min-w-4 text-center text-sm">{item.quantity}</span>
                                                    <button onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity"><Plus size={15} /></button>
                                                </div>
                                                <p className="font-semibold">{money(item.price * item.quantity)}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <aside className="h-fit rounded-2xl border border-main bg-surface p-6">
                                <h2 className="font-display text-2xl">Order Summary</h2>
                                <div className="mt-6 flex justify-between text-sm text-muted"><span>Subtotal</span><span>{money(subtotal)}</span></div>
                                <div className="mt-3 flex justify-between text-sm text-muted"><span>Taxes / charges</span><span>Calculated at restaurant</span></div>
                                <div className="my-5 border-t border-main" />
                                <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{money(subtotal)}</span></div>
                                <Link href="/checkout" className="gold-button mt-7 block rounded-full px-5 py-4 text-center font-semibold">Proceed to Checkout</Link>
                                <Link href="/menu" className="mt-4 block text-center text-sm text-gold">Continue Shopping</Link>
                            </aside>
                        </div>
                    )}
                </div>
            </section>
        </CustomerLayout>
    );
}

const checkoutSchema = Yup.object({
    name: Yup.string().min(2).required("Name is required"),
    phone: Yup.string().min(7).required("Phone is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    address: Yup.string().min(5).required("Address is required"),
    instructions: Yup.string(),
});

export function CheckoutPage() {
    const [cart, setCart] = useState([]);

    useEffect(() => setCart(getCart()), []);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <CustomerLayout>
            <PageHeading eyebrow="Almost There" title="Complete your order." description="Add your details and review your order before placing it." />
            <section className="section-padding pt-0">
                {cart.length === 0 ? (
                    <div className="mx-auto max-w-xl rounded-2xl border border-main p-10 text-center">
                        <h2 className="font-display text-2xl">No items to checkout</h2>
                        <Link href="/menu" className="gold-button mt-5 inline-block rounded-full px-7 py-3">Browse Menu</Link>
                    </div>
                ) : (
                    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_380px]">
                        <div className="rounded-2xl border border-main bg-surface p-6 md:p-9">
                            <h2 className="font-display text-3xl">Delivery / Contact Details</h2>
                            <Formik
                                initialValues={{ name: "", phone: "", email: "", address: "", instructions: "" }}
                                validationSchema={checkoutSchema}
                                onSubmit={(values, { setSubmitting }) => {
                                    const orders = getOrders();
                                    const order = {
                                        id: `PK${Date.now().toString().slice(-8)}`,
                                        ...values,
                                        items: cart,
                                        total,
                                        status: "Received",
                                        paymentMethod: "Pay at Restaurant",
                                        date: new Date().toISOString(),
                                    };
                                    saveOrders([order, ...orders]);
                                    const customers = getCustomers();
                                    if (!customers.some((c) => c.email === values.email)) {
                                        saveCustomers([{ ...values, joinedAt: new Date().toISOString() }, ...customers]);
                                    }
                                    saveCart([]);
                                    localStorage.setItem("pk-last-order", JSON.stringify(order));
                                    window.location.href = "/order-success";
                                    setSubmitting(false);
                                }}
                            >
                                {({ isSubmitting }) => (
                                    <Form className="mt-7 space-y-5">
                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <FormField name="name" label="Full Name" placeholder="Your full name" />
                                            <FormField name="phone" label="Phone Number" placeholder="+91..." />
                                            <FormField name="email" label="Email Address" placeholder="you@example.com" />
                                        </div>
                                        <FormField name="address" label="Address / Table Preference" placeholder="Enter your address or preferred table details" textarea />
                                        <FormField name="instructions" label="Special Instructions (Optional)" placeholder="Any additional instructions?" textarea />
                                        <div className="rounded-xl bg-main p-4 text-sm text-muted">
                                            Demo checkout: payment is not collected online. The order will be saved locally for the admin demo.
                                        </div>
                                        <button disabled={isSubmitting} className="gold-button w-full rounded-full px-6 py-4 font-semibold">Place Order · {money(total)}</button>
                                    </Form>
                                )}
                            </Formik>
                        </div>
                        <aside className="h-fit rounded-2xl border border-main bg-surface p-6">
                            <h2 className="font-display text-2xl">Your Order</h2>
                            <div className="mt-6 space-y-4">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex justify-between gap-4 text-sm">
                                        <span className="text-muted">{item.name} × {item.quantity}</span>
                                        <span className="font-semibold">{money(item.price * item.quantity)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="my-5 border-t border-main" />
                            <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{money(total)}</span></div>
                        </aside>
                    </div>
                )}
            </section>
        </CustomerLayout>
    );
}

export function OrderSuccessPage() {
    const [order, setOrder] = useState(null);

    useEffect(() => {
        try { setOrder(JSON.parse(localStorage.getItem("pk-last-order") || "null")); } catch { }
    }, []);

    return (
        <CustomerLayout>
            <section className="section-padding">
                <div className="mx-auto max-w-xl rounded-3xl border border-main bg-surface px-6 py-16 text-center">
                    <CheckCircle2 className="mx-auto text-gold" size={64} />
                    <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-gold">Thank You</p>
                    <h1 className="mt-3 font-display text-4xl">Your order is received.</h1>
                    <p className="mt-4 leading-7 text-muted">Thank you for choosing Pots & Kettles. Your order has been saved in this website demo.</p>
                    {order && <div className="mt-7 rounded-xl bg-main p-5 text-left"><div className="flex justify-between"><span className="text-muted">Order ID</span><strong>{order.id}</strong></div><div className="mt-3 flex justify-between"><span className="text-muted">Total</span><strong>{money(order.total)}</strong></div></div>}
                    <Link href="/" className="gold-button mt-8 inline-flex rounded-full px-8 py-4 font-semibold">Back to Home</Link>
                </div>
            </section>
        </CustomerLayout>
    );
}

export function AccountPage() {
    const [orders, setOrders] = useState([]);
    const [customer, setCustomer] = useState(null);

    useEffect(() => {
        setOrders(getOrders());
        try { setCustomer(JSON.parse(localStorage.getItem("pk-customer-session") || "null")); } catch { }
    }, []);

    return (
        <CustomerLayout>
            <PageHeading eyebrow="My Account" title="Your dining activity." description="Review your recent orders and keep track of your restaurant visits." />
            <section className="section-padding pt-0">
                <div className="mx-auto max-w-5xl">
                    <div className="rounded-2xl border border-main bg-surface p-6">
                        <h2 className="font-display text-2xl">Welcome{customer?.name ? `, ${customer.name}` : ""}</h2>
                        <p className="mt-2 text-sm text-muted">This demo account shows orders placed from this browser.</p>
                    </div>
                    <h2 className="mt-10 font-display text-3xl">Recent Orders</h2>
                    {orders.length === 0 ? (
                        <div className="mt-5 rounded-2xl border border-main p-10 text-center text-muted">No orders found yet.</div>
                    ) : (
                        <div className="mt-5 space-y-4">
                            {orders.map((order) => (
                                <div key={order.id} className="rounded-2xl border border-main bg-surface p-5">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div><p className="font-semibold">{order.id}</p><p className="mt-1 text-xs text-muted">{new Date(order.date).toLocaleString("en-IN")}</p></div>
                                        <span className="rounded-full bg-main px-4 py-2 text-xs font-semibold text-gold">{order.status}</span>
                                    </div>
                                    <div className="mt-4 flex justify-between gap-3 border-t border-main pt-4 text-sm"><span className="text-muted">{order.items?.length || 0} item types</span><strong>{money(order.total)}</strong></div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </CustomerLayout>
    );
}