"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme } from "./theme-provider";
import {
    Sun, Moon, Menu, X, ShoppingBag, ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
    { label: "Home", href: "/" },
    { label: "Our Story", href: "/about" },
    { label: "Menu", href: "/menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
    const { theme, toggleTheme, mounted } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-main bg-main/95 backdrop-blur-xl">
            <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 md:px-10">

                <Link href="/" className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#bd9957] text-xl font-display text-gold">
                        P<span className="text-sm">&</span>K
                    </div>
                    <div>
                        <h1 className="font-display text-xl font-semibold tracking-wide">
                            Pots & Kettles
                        </h1>
                        <p className="text-[9px] tracking-[3px] text-muted">
                            FINE DINING
                        </p>
                    </div>
                </Link>

                <nav className="hidden items-center gap-8 lg:flex">
                    {links.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-sm text-muted transition hover:text-gold"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle colour theme"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-main transition hover:border-[#bd9957]"
                    >
                        {mounted && theme === "dark" ? (
                            <Sun size={18} className="text-gold" />
                        ) : (
                            <Moon size={18} />
                        )}
                    </button>

                    <Link
                        href="/cart"
                        aria-label="Shopping cart"
                        className="hidden h-10 w-10 items-center justify-center rounded-full border border-main md:flex"
                    >
                        <ShoppingBag size={18} />
                    </Link>

                    <Link
                        href="/reservations"
                        className="gold-button hidden px-5 py-3 text-xs font-semibold tracking-wider md:block"
                    >
                        RESERVE A TABLE
                    </Link>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="flex h-10 w-10 items-center justify-center lg:hidden"
                        aria-label="Toggle navigation"
                    >
                        {menuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden border-t border-main bg-main lg:hidden"
                    >
                        <div className="flex flex-col px-6 py-5">
                            {links.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="border-b border-main py-4 text-sm"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link
                                href="/reservations"
                                onClick={() => setMenuOpen(false)}
                                className="gold-button mt-5 py-3 text-center text-sm"
                            >
                                Reserve a Table
                            </Link>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}