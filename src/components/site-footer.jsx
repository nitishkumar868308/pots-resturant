"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

export default function SiteFooter() {
    const [currentYear, setCurrentYear] = useState("");

    useEffect(() => {
        setCurrentYear(String(new Date().getFullYear()));
    }, []);
    return (
        <footer className="border-t border-main bg-surface">
            <div className="mx-auto grid max-w-[1320px] gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-10">

                <div className="lg:col-span-2">
                    <h2 className="font-display text-3xl font-semibold">
                        Pots <span className="text-gold">&</span> Kettles
                    </h2>
                    <p className="mt-5 max-w-md text-sm leading-7 text-muted">
                        A celebration of exceptional flavours, thoughtful hospitality
                        and beautiful dining experiences. Every dish tells a story.
                    </p>
                    <div className="mt-6 flex gap-3">
                        <a
                            href="#"
                            aria-label="Instagram"
                            className="rounded-full border border-main p-3 transition hover:border-[#C13584] hover:text-[#C13584]"
                        >
                            <FaInstagram size={18} />
                        </a>

                        <a
                            href="#"
                            aria-label="Facebook"
                            className="rounded-full border border-main p-3 transition hover:border-[#1877F2] hover:text-[#1877F2]"
                        >
                            <FaFacebookF size={18} />
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="font-display text-lg">Explore</h3>
                    <div className="mt-5 flex flex-col gap-4 text-sm text-muted">
                        <Link href="/about" className="hover:text-gold">Our Story</Link>
                        <Link href="/menu" className="hover:text-gold">Our Menu</Link>
                        <Link href="/gallery" className="hover:text-gold">Gallery</Link>
                        <Link href="/reservations" className="hover:text-gold">Reservations</Link>
                    </div>
                </div>

                <div>
                    <h3 className="font-display text-lg">Visit Us</h3>
                    <div className="mt-5 space-y-4 text-sm leading-6 text-muted">
                        <p>Location details coming soon.</p>
                        <p>Opening hours: To be announced</p>
                        <a href="mailto:hello@potsandkettles.com" className="inline-flex items-center gap-2 text-gold">
                            Get in touch <ArrowUpRight size={15} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="border-t border-main px-6 py-6">
                <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-3 text-xs text-muted md:flex-row">
                    <p>© {currentYear} Pots & Kettles. All rights reserved.</p>
                    <p>Crafted with passion. Served with love.</p>
                </div>
            </div>
        </footer>
    );
}
