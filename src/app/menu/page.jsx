
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

import {
    Search,
    ShoppingBag,
    Plus,
    SlidersHorizontal,
    Leaf,
    ArrowRight,
    X,
    UtensilsCrossed,
    ChefHat,
    Check,
    ArrowUpDown,
} from "lucide-react";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Button from "@/components/ui/button";
import EmptyState from "@/components/ui/empty-state";
import { getMenu, addToCart } from "@/lib/restaurant-store";

import {
    categories,
    menuItems,
    formatPrice,
} from "@/data/menu";

export default function MenuPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [search, setSearch] = useState("");
    const [vegetarianOnly, setVegetarianOnly] = useState(false);
    const [sortBy, setSortBy] = useState("popular");

    const [cart, setCart] = useState([]);
    const [cartReady, setCartReady] = useState(false);
    const [addingId, setAddingId] = useState(null);

    const [filterOpen, setFilterOpen] = useState(false);
    const [draftCategory, setDraftCategory] = useState("All");
    const [draftVegetarian, setDraftVegetarian] = useState(false);
    const [draftSort, setDraftSort] = useState("popular");

    const [menu, setMenu] = useState(menuItems);

    useEffect(() => {
        setMenu(getMenu());
    }, []);

    useEffect(() => {
        try {
            const savedCart = JSON.parse(
                localStorage.getItem("pk-cart") || "[]"
            );

            setCart(Array.isArray(savedCart) ? savedCart : []);
        } catch {
            setCart([]);
        }

        setCartReady(true);
    }, []);

    const filteredItems = useMemo(() => {
        let items = [...menu];

        if (activeCategory !== "All") {
            items = items.filter(
                (item) => item.category === activeCategory
            );
        }

        if (search.trim()) {
            const query = search.toLowerCase();

            items = items.filter(
                (item) =>
                    item.name.toLowerCase().includes(query) ||
                    item.description.toLowerCase().includes(query) ||
                    item.category.toLowerCase().includes(query)
            );
        }

        if (vegetarianOnly) {
            items = items.filter((item) => item.vegetarian);
        }

        if (sortBy === "price-low") {
            items.sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-high") {
            items.sort((a, b) => b.price - a.price);
        } else if (sortBy === "name") {
            items.sort((a, b) => a.name.localeCompare(b.name));
        }

        return items;
    }, [menu, activeCategory, search, vegetarianOnly, sortBy]);

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const activeFilterCount =
        (activeCategory !== "All" ? 1 : 0) +
        (vegetarianOnly ? 1 : 0) +
        (sortBy !== "popular" ? 1 : 0);

    const saveCart = (updatedCart) => {
        setCart(updatedCart);

        localStorage.setItem(
            "pk-cart",
            JSON.stringify(updatedCart)
        );

        window.dispatchEvent(new Event("pk-cart-updated"));
    };

    const handleAddToCart = async (product) => {
        if (addingId !== null) return;

        if (product.available === false) {
            toast.error("This dish is currently unavailable");
            return;
        }

        setAddingId(product.id);

        const existingItem = cart.find(
            (item) => item.id === product.id
        );

        const updatedCart = existingItem
            ? cart.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
            : [
                ...cart,
                {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1,
                },
            ];

        saveCart(updatedCart);

        await new Promise((resolve) => setTimeout(resolve, 300));

        setAddingId(null);
        toast.success(`${product.name} added to cart`);
    };

    const totalItems = (id) =>
        cart.find((item) => item.id === id)?.quantity || 0;

    const openFilters = () => {
        setDraftCategory(activeCategory);
        setDraftVegetarian(vegetarianOnly);
        setDraftSort(sortBy);
        setFilterOpen(true);
    };

    const applyFilters = () => {
        setActiveCategory(draftCategory);
        setVegetarianOnly(draftVegetarian);
        setSortBy(draftSort);
        setFilterOpen(false);
    };

    const resetFilters = () => {
        setDraftCategory("All");
        setDraftVegetarian(false);
        setDraftSort("popular");
    };

    const clearAll = () => {
        setActiveCategory("All");
        setVegetarianOnly(false);
        setSortBy("popular");
        setSearch("");
    };

    return (
        <>
            <SiteHeader />

            <main className="min-h-screen bg-main">

                {/* Compact Menu Heading */}

                <section className="relative overflow-hidden border-b border-main bg-surface">
                    <div className="mx-auto flex max-w-[1320px] flex-col items-center px-6 py-10 text-center md:py-14">
                        <div className="mb-3 flex items-center gap-3 text-gold">
                            <span className="h-px w-8 bg-[#bd9957]" />
                            <ChefHat size={19} />
                            <span className="h-px w-8 bg-[#bd9957]" />
                        </div>

                        <motion.h1
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="font-display text-3xl font-medium md:text-5xl"
                        >
                            Discover Our <span className="italic text-gold">Cuisine</span>
                        </motion.h1>

                        <p className="mt-3 max-w-lg text-xs leading-6 text-muted md:text-sm">
                            Explore handcrafted dishes, fresh ingredients and
                            unforgettable flavours made with passion.
                        </p>
                    </div>
                </section>

                {/* Menu Content */}

                <section className="mx-auto max-w-[1320px] px-5 py-9 md:px-8 md:py-14">

                    {/* Top Heading and Cart */}

                    <div className="mb-7 flex items-center justify-between gap-4">
                        <div>
                            <p className="text-[10px] font-semibold tracking-[3px] text-gold">
                                THE COLLECTION
                            </p>

                            <h2 className="mt-1 font-display text-2xl md:text-3xl">
                                Explore Our Dishes
                            </h2>
                        </div>

                        <Link
                            href="/cart"
                            className="relative flex h-12 items-center gap-2 rounded-full border border-main bg-surface px-4 transition hover:border-[#bd9957]"
                        >
                            <ShoppingBag size={19} className="text-gold" />

                            <span className="hidden text-sm sm:inline">
                                My Cart
                            </span>

                            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#bd9957] px-1 text-xs text-white">
                                {cartReady ? cartCount : 0}
                            </span>
                        </Link>
                    </div>

                    {/* Search and Filter */}

                    <div className="flex flex-col gap-3 sm:flex-row">

                        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-main bg-surface px-4 transition focus-within:border-[#bd9957]">
                            <Search size={19} className="shrink-0 text-muted" />

                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search your favourite dishes..."
                                className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-muted"
                            />

                            {search && (
                                <button
                                    onClick={() => setSearch("")}
                                    aria-label="Clear search"
                                    className="text-muted hover:text-gold"
                                >
                                    <X size={17} />
                                </button>
                            )}
                        </div>

                        <button
                            onClick={openFilters}
                            className="relative flex shrink-0 items-center justify-center gap-3 rounded-xl border border-main bg-surface px-6 py-4 text-sm font-medium transition hover:border-[#bd9957] hover:text-gold"
                        >
                            <SlidersHorizontal size={18} />

                            Filters

                            {activeFilterCount > 0 && (
                                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#bd9957] px-1 text-[10px] text-white">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Active Filter Labels */}

                    {(activeCategory !== "All" || vegetarianOnly || sortBy !== "popular") && (
                        <div className="mt-5 flex flex-wrap items-center gap-2">
                            <span className="mr-1 text-xs text-muted">
                                Active filters:
                            </span>

                            {activeCategory !== "All" && (
                                <button
                                    onClick={() => setActiveCategory("All")}
                                    className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-3 py-2 text-xs"
                                >
                                    {activeCategory}
                                    <X size={13} />
                                </button>
                            )}

                            {vegetarianOnly && (
                                <button
                                    onClick={() => setVegetarianOnly(false)}
                                    className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-3 py-2 text-xs"
                                >
                                    Vegetarian
                                    <X size={13} />
                                </button>
                            )}

                            {sortBy !== "popular" && (
                                <button
                                    onClick={() => setSortBy("popular")}
                                    className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-3 py-2 text-xs"
                                >
                                    {sortBy === "price-low"
                                        ? "Price: Low to High"
                                        : sortBy === "price-high"
                                            ? "Price: High to Low"
                                            : "Name: A to Z"}
                                    <X size={13} />
                                </button>
                            )}

                            <button
                                onClick={clearAll}
                                className="ml-1 text-xs font-semibold text-gold hover:underline"
                            >
                                Clear all
                            </button>
                        </div>
                    )}

                    {/* Results Heading */}

                    <div className="mb-6 mt-9 flex items-center justify-between">
                        <p className="text-sm text-muted">
                            Showing{" "}
                            <span className="font-semibold text-foreground">
                                {filteredItems.length}
                            </span>{" "}
                            dishes
                        </p>

                        <p className="hidden text-xs text-muted sm:block">
                            Crafted fresh, served beautifully
                        </p>
                    </div>

                    {/* Food Cards */}

                    {filteredItems.length > 0 ? (
                        <motion.div
                            layout
                            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-7"
                        >
                            <AnimatePresence mode="popLayout">
                                {filteredItems.map((item, index) => (
                                    <motion.article
                                        layout
                                        key={item.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.94 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: index * 0.045,
                                        }}
                                        className="group overflow-hidden rounded-2xl border border-main bg-surface transition-shadow duration-500 hover:shadow-xl"
                                    >
                                        {/* Image */}

                                        <div className="relative h-[245px] overflow-hidden bg-surface-soft sm:h-[225px]">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                            />

                                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-70" />

                                            {item.tag && (
                                                <span className="absolute left-4 top-4 rounded-full bg-[#bd9957] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white shadow-lg">
                                                    {item.tag}
                                                </span>
                                            )}

                                            {item.vegetarian && (
                                                <span
                                                    title="Vegetarian"
                                                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-lg"
                                                >
                                                    <Leaf size={17} className="text-green-600" />
                                                </span>
                                            )}

                                            {totalItems(item.id) > 0 && (
                                                <span className="absolute bottom-4 right-4 rounded-full bg-black/80 px-3 py-2 text-[11px] text-white backdrop-blur-md">
                                                    {totalItems(item.id)} in cart
                                                </span>
                                            )}
                                        </div>

                                        {/* Details */}

                                        <div className="p-5">
                                            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gold">
                                                {item.category}
                                            </p>

                                            <h3 className="mt-2 font-display text-xl font-semibold transition-colors group-hover:text-gold">
                                                {item.name}
                                            </h3>

                                            <p className="mt-3 min-h-[60px] text-xs leading-6 text-muted">
                                                {item.description}
                                            </p>

                                            <div className="mt-5 flex items-center justify-between border-t border-main pt-4">
                                                <div>
                                                    <p className="text-[10px] text-muted">
                                                        Price
                                                    </p>

                                                    <p className="mt-1 text-lg font-semibold text-gold">
                                                        {formatPrice(item.price)}
                                                    </p>
                                                </div>

                                                <Button
                                                    size="sm"
                                                    loading={addingId === item.id}
                                                    disabled={
                                                        !cartReady ||
                                                        addingId !== null ||
                                                        item.available === false
                                                    }
                                                    onClick={() => handleAddToCart(item)}
                                                >
                                                    <Plus size={15} />
                                                    {item.available === false ? "Unavailable" : "Add to Cart"}
                                                </Button>
                                            </div>
                                        </div>
                                    </motion.article>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <EmptyState
                            title="No dishes found"
                            description="We couldn't find any dishes matching your search. Try changing your filters."
                            icon={UtensilsCrossed}
                            actionText="Clear Filters"
                            onAction={clearAll}
                        />
                    )}
                </section>

                {/* Bottom Reservation CTA */}

                <section className="relative overflow-hidden bg-[#211e19] px-6 py-16 text-center text-white md:py-20">
                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#bd9957]/20" />
                    <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-[#bd9957]/20" />

                    <div className="relative z-10">
                        <p className="text-[10px] font-semibold tracking-[4px] text-[#d5b36f]">
                            YOUR TABLE AWAITS
                        </p>

                        <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl md:text-5xl">
                            A Beautiful Meal Begins With a Table
                        </h2>

                        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/60">
                            Bring your favourite people together and enjoy an
                            exceptional dining experience.
                        </p>

                        <Link
                            href="/reservations"
                            className="mt-8 inline-flex items-center gap-3 bg-[#bd9957] px-7 py-4 text-xs font-semibold tracking-wider text-white transition hover:-translate-y-1 hover:bg-[#a78343]"
                        >
                            RESERVE YOUR TABLE
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </section>

            </main>

            <SiteFooter />

            {/* Animated Filter Panel */}

            <AnimatePresence>
                {filterOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setFilterOpen(false)}
                            className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: typeof window !== "undefined" && window.innerWidth < 768 ? "100%" : 35,
                            }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{
                                opacity: 0,
                                y: typeof window !== "undefined" && window.innerWidth < 768 ? "100%" : 35,
                            }}
                            transition={{ type: "spring", damping: 28, stiffness: 280 }}
                            className="fixed bottom-0 left-0 right-0 z-[101] max-h-[88vh] overflow-y-auto rounded-t-[28px] border border-main bg-surface p-6 shadow-2xl md:bottom-auto md:left-1/2 md:right-auto md:top-1/2 md:w-full md:max-w-lg md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-2xl"
                        >
                            {/* Mobile Handle */}

                            <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-surface-soft md:hidden" />

                            <div className="flex items-center justify-between border-b border-main pb-5">
                                <div>
                                    <h3 className="font-display text-2xl font-semibold">
                                        Filters & Sort
                                    </h3>

                                    <p className="mt-1 text-xs text-muted">
                                        Find exactly what you are craving
                                    </p>
                                </div>

                                <button
                                    onClick={() => setFilterOpen(false)}
                                    aria-label="Close filters"
                                    className="rounded-full border border-main p-2 transition hover:text-gold"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            {/* Categories */}

                            <div className="mt-6">
                                <h4 className="mb-4 text-sm font-semibold">
                                    Categories
                                </h4>

                                <div className="flex flex-wrap gap-2">
                                    {categories.map((category) => (
                                        <button
                                            key={category}
                                            onClick={() => setDraftCategory(category)}
                                            className={`rounded-full border px-4 py-2.5 text-xs transition ${draftCategory === category
                                                ? "border-[#bd9957] bg-[#bd9957] text-white"
                                                : "border-main text-muted hover:border-[#bd9957]"
                                                }`}
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Dietary Preference */}

                            <div className="mt-7 border-t border-main pt-6">
                                <h4 className="mb-4 text-sm font-semibold">
                                    Dietary Preference
                                </h4>

                                <button
                                    onClick={() => setDraftVegetarian(!draftVegetarian)}
                                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-sm transition ${draftVegetarian
                                        ? "border-green-600 bg-green-600/5"
                                        : "border-main"
                                        }`}
                                >
                                    <span className="flex items-center gap-3">
                                        <Leaf size={19} className="text-green-600" />
                                        Vegetarian Only
                                    </span>

                                    <span
                                        className={`flex h-5 w-5 items-center justify-center rounded border ${draftVegetarian
                                            ? "border-green-600 bg-green-600 text-white"
                                            : "border-main"
                                            }`}
                                    >
                                        {draftVegetarian && <Check size={13} />}
                                    </span>
                                </button>
                            </div>

                            {/* Sorting */}

                            <div className="mt-7 border-t border-main pt-6">
                                <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                                    <ArrowUpDown size={16} className="text-gold" />
                                    Sort By
                                </h4>

                                <div className="space-y-2">
                                    {[
                                        { value: "popular", label: "Default Order" },
                                        { value: "price-low", label: "Price: Low to High" },
                                        { value: "price-high", label: "Price: High to Low" },
                                        { value: "name", label: "Name: A to Z" },
                                    ].map((option) => (
                                        <button
                                            key={option.value}
                                            onClick={() => setDraftSort(option.value)}
                                            className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${draftSort === option.value
                                                ? "border-[#bd9957] bg-[#bd9957]/5 text-gold"
                                                : "border-main text-muted"
                                                }`}
                                        >
                                            {option.label}

                                            {draftSort === option.value && (
                                                <Check size={17} />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Footer Actions */}

                            <div className="mt-7 flex gap-3 border-t border-main pt-5">
                                <Button
                                    variant="outline"
                                    className="flex-1"
                                    onClick={resetFilters}
                                >
                                    Reset
                                </Button>

                                <Button
                                    className="flex-1"
                                    onClick={applyFilters}
                                >
                                    Apply Filters
                                </Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
