
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

import {
    ShoppingBag,
    ArrowLeft,
    ArrowRight,
    Plus,
    Minus,
    Trash2,
    UtensilsCrossed,
    ShieldCheck,
    Truck,
    Clock,
    Tag,
    X,
} from "lucide-react";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Button from "@/components/ui/button";
import EmptyState from "@/components/ui/empty-state";
import ConfirmModal from "@/components/ui/confirm-modal";
import { formatPrice } from "@/data/menu";

const STORAGE_KEY = "pk-cart";

export default function CartPage() {
    const [cart, setCart] = useState([]);
    const [cartReady, setCartReady] = useState(false);
    const [removingItem, setRemovingItem] = useState(null);
    const [updatingId, setUpdatingId] = useState(null);
    const [removeLoading, setRemoveLoading] = useState(false);

    const loadCart = useCallback(() => {
        try {
            const savedCart = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            setCart(
                Array.isArray(savedCart)
                    ? savedCart.filter(
                        (item) =>
                            item &&
                            Number.isFinite(Number(item.id)) &&
                            Number.isFinite(Number(item.price)) &&
                            Number.isFinite(Number(item.quantity)) &&
                            Number(item.quantity) > 0
                    )
                    : []
            );
        } catch {
            setCart([]);
        }

        setCartReady(true);
    }, []);

    useEffect(() => {
        loadCart();

        const handleCartUpdate = () => loadCart();

        window.addEventListener("storage", handleCartUpdate);
        window.addEventListener("pk-cart-updated", handleCartUpdate);

        return () => {
            window.removeEventListener("storage", handleCartUpdate);
            window.removeEventListener("pk-cart-updated", handleCartUpdate);
        };
    }, [loadCart]);

    const saveCart = (updatedCart) => {
        setCart(updatedCart);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCart));
        window.dispatchEvent(new Event("pk-cart-updated"));
    };

    const itemCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = useMemo(
        () =>
            cart.reduce(
                (total, item) => total + item.price * item.quantity,
                0
            ),
        [cart]
    );

    // Demo charges: replace with actual restaurant pricing later.
    const packagingCharge = cart.length > 0 ? 20 : 0;
    const tax = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + packagingCharge + tax;

    const updateQuantity = async (itemId, change) => {
        if (updatingId !== null) return;

        const selectedItem = cart.find((item) => item.id === itemId);
        if (!selectedItem) return;

        const nextQuantity = selectedItem.quantity + change;

        if (nextQuantity < 1) return;

        setUpdatingId(itemId);

        const updatedCart = cart.map((item) =>
            item.id === itemId
                ? { ...item, quantity: nextQuantity }
                : item
        );

        saveCart(updatedCart);

        await new Promise((resolve) => setTimeout(resolve, 180));

        setUpdatingId(null);
    };

    const confirmRemove = async () => {
        if (!removingItem) return;

        setRemoveLoading(true);

        const updatedCart = cart.filter(
            (item) => item.id !== removingItem.id
        );

        saveCart(updatedCart);

        await new Promise((resolve) => setTimeout(resolve, 250));

        toast.success(`${removingItem.name} removed from cart`);

        setRemovingItem(null);
        setRemoveLoading(false);
    };

    const clearCart = () => {
        saveCart([]);
        toast.success("Your cart has been cleared");
    };

    if (!cartReady) {
        return (
            <>
                <SiteHeader />

                <main className="flex min-h-[65vh] items-center justify-center bg-main">
                    <div className="text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-soft text-gold">
                            <ShoppingBag size={28} />
                        </div>

                        <p className="mt-5 text-sm text-muted">
                            Loading your shopping bag...
                        </p>
                    </div>
                </main>

                <SiteFooter />
            </>
        );
    }

    return (
        <>
            <SiteHeader />

            <main className="min-h-screen bg-main">

                {/* Page Heading */}

                <section className="border-b border-main bg-surface">
                    <div className="mx-auto max-w-[1320px] px-6 py-10 md:py-14">
                        <div className="flex items-center gap-2 text-xs text-muted">
                            <Link href="/" className="hover:text-gold">
                                Home
                            </Link>

                            <span>/</span>

                            <span className="text-gold">Shopping Cart</span>
                        </div>

                        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <div>
                                <p className="text-[10px] font-semibold tracking-[4px] text-gold">
                                    YOUR SELECTION
                                </p>

                                <h1 className="mt-2 font-display text-4xl md:text-5xl">
                                    Your Shopping Bag
                                </h1>

                                <p className="mt-3 text-sm text-muted">
                                    Review your selection before moving to checkout.
                                </p>
                            </div>

                            <div className="flex items-center gap-3 text-sm text-muted">
                                <ShoppingBag size={19} className="text-gold" />
                                {itemCount} {itemCount === 1 ? "Item" : "Items"}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Cart Content */}

                <section className="mx-auto max-w-[1320px] px-5 py-10 md:px-8 md:py-14">

                    {cart.length === 0 ? (
                        <div className="mx-auto max-w-xl rounded-2xl border border-main bg-surface">
                            <EmptyState
                                title="Your bag is waiting"
                                description="You haven't added anything delicious yet. Explore our menu and find something special."
                                icon={ShoppingBag}
                                actionText="Explore Our Menu"
                                onAction={() => {
                                    window.location.href = "/menu";
                                }}
                            />
                        </div>
                    ) : (
                        <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">

                            {/* Cart Items */}

                            <div>
                                <div className="mb-5 flex items-center justify-between">
                                    <h2 className="font-display text-2xl">
                                        Selected Dishes
                                    </h2>

                                    <button
                                        onClick={clearCart}
                                        className="text-xs font-medium text-red-500 transition hover:underline"
                                    >
                                        Clear Cart
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <AnimatePresence mode="popLayout">
                                        {cart.map((item) => (
                                            <motion.article
                                                key={item.id}
                                                layout
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, x: -30 }}
                                                transition={{ duration: 0.25 }}
                                                className="overflow-hidden rounded-2xl border border-main bg-surface p-4 sm:p-5"
                                            >
                                                <div className="flex gap-4 sm:gap-6">

                                                    {/* Product Image */}

                                                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-surface-soft sm:h-36 sm:w-36">
                                                        {item.image && (
                                                            <Image
                                                                src={item.image}
                                                                alt={item.name}
                                                                fill
                                                                sizes="144px"
                                                                className="object-cover"
                                                            />
                                                        )}
                                                    </div>

                                                    {/* Product Details */}

                                                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                                                        <div>
                                                            <div className="flex items-start justify-between gap-2">
                                                                <div className="min-w-0">
                                                                    <p className="text-[10px] font-semibold tracking-[2px] text-gold">
                                                                        POTS & KETTLES
                                                                    </p>

                                                                    <h3 className="mt-2 font-display text-lg font-semibold sm:text-xl">
                                                                        {item.name}
                                                                    </h3>

                                                                    <p className="mt-1 text-xs text-muted">
                                                                        Freshly prepared for you
                                                                    </p>
                                                                </div>

                                                                <button
                                                                    onClick={() => setRemovingItem(item)}
                                                                    aria-label={`Remove ${item.name}`}
                                                                    className="shrink-0 rounded-full border border-main p-2 text-muted transition hover:border-red-500 hover:text-red-500"
                                                                >
                                                                    <Trash2 size={16} />
                                                                </button>
                                                            </div>
                                                        </div>

                                                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                                            {/* Quantity */}

                                                            <div className="flex items-center gap-3 rounded-full border border-main px-3 py-2">
                                                                <button
                                                                    onClick={() => updateQuantity(item.id, -1)}
                                                                    disabled={item.quantity <= 1 || updatingId !== null}
                                                                    aria-label="Decrease quantity"
                                                                    className="text-muted transition hover:text-gold disabled:opacity-30"
                                                                >
                                                                    <Minus size={15} />
                                                                </button>

                                                                <span className="min-w-5 text-center text-sm font-semibold">
                                                                    {item.quantity}
                                                                </span>

                                                                <button
                                                                    onClick={() => updateQuantity(item.id, 1)}
                                                                    disabled={updatingId !== null}
                                                                    aria-label="Increase quantity"
                                                                    className="text-muted transition hover:text-gold disabled:opacity-30"
                                                                >
                                                                    <Plus size={15} />
                                                                </button>
                                                            </div>

                                                            <p className="text-base font-semibold text-gold">
                                                                {formatPrice(item.price * item.quantity)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.article>
                                        ))}
                                    </AnimatePresence>
                                </div>

                                {/* Continue Shopping */}

                                <Link
                                    href="/menu"
                                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:gap-3"
                                >
                                    <ArrowLeft size={17} />
                                    Continue Shopping
                                </Link>
                            </div>

                            {/* Order Summary */}

                            <aside className="lg:sticky lg:top-28">
                                <div className="overflow-hidden rounded-2xl border border-main bg-surface">

                                    <div className="border-b border-main px-6 py-5">
                                        <h2 className="font-display text-2xl">
                                            Order Summary
                                        </h2>

                                        <p className="mt-1 text-xs text-muted">
                                            A quick overview of your order
                                        </p>
                                    </div>

                                    <div className="space-y-5 p-6">

                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted">
                                                Subtotal ({itemCount} items)
                                            </span>

                                            <span className="font-semibold">
                                                {formatPrice(subtotal)}
                                            </span>
                                        </div>

                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted">
                                                Packaging Charge
                                            </span>

                                            <span className="font-semibold">
                                                {formatPrice(packagingCharge)}
                                            </span>
                                        </div>

                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted">
                                                Estimated Tax (5%)
                                            </span>

                                            <span className="font-semibold">
                                                {formatPrice(tax)}
                                            </span>
                                        </div>

                                        <div className="border-t border-dashed border-main pt-5">
                                            <div className="flex items-center justify-between">
                                                <span className="font-semibold">
                                                    Total Amount
                                                </span>

                                                <span className="font-display text-2xl font-semibold text-gold">
                                                    {formatPrice(grandTotal)}
                                                </span>
                                            </div>
                                        </div>

                                        <Link href="/checkout" className="block">
                                            <Button block size="lg" className="w-full">
                                                Proceed to Checkout
                                                <ArrowRight size={17} />
                                            </Button>
                                        </Link>

                                        <div className="flex items-center justify-center gap-2 text-xs text-muted">
                                            <ShieldCheck size={16} className="text-gold" />
                                            Secure checkout experience
                                        </div>
                                    </div>

                                    {/* Benefits */}

                                    <div className="space-y-4 border-t border-main bg-surface-soft p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-gold">
                                                <UtensilsCrossed size={18} />
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold">
                                                    Freshly Prepared
                                                </p>

                                                <p className="text-xs text-muted">
                                                    Made with care and quality ingredients
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-gold">
                                                <Clock size={18} />
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold">
                                                    Timely Service
                                                </p>

                                                <p className="text-xs text-muted">
                                                    Enjoy a smooth ordering experience
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-gold">
                                                <Truck size={18} />
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold">
                                                    Convenient Ordering
                                                </p>

                                                <p className="text-xs text-muted">
                                                    Your favourites, just a few steps away
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    )}
                </section>

                {/* Bottom CTA */}

                {cart.length > 0 && (
                    <section className="border-t border-main bg-surface px-6 py-12 text-center">
                        <p className="font-display text-2xl">
                            Good food is always worth sharing.
                        </p>

                        <Link
                            href="/menu"
                            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
                        >
                            Discover More Dishes
                            <ArrowRight size={16} />
                        </Link>
                    </section>
                )}

            </main>

            <SiteFooter />

            {/* Remove Confirmation */}

            <ConfirmModal
                isOpen={Boolean(removingItem)}
                onClose={() => {
                    if (!removeLoading) setRemovingItem(null);
                }}
                onConfirm={confirmRemove}
                title="Remove this dish?"
                description={
                    removingItem
                        ? `Are you sure you want to remove ${removingItem.name} from your shopping bag?`
                        : ""
                }
                confirmText="Remove Item"
                cancelText="Keep Item"
                variant="danger"
                loading={removeLoading}
            />
        </>
    );
}
