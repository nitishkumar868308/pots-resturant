
"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function Modal({
    isOpen,
    onClose,
    title,
    description,
    children,
    size = "md",
    closeOnOverlay = true,
}) {
    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;

        const handleEscape = (event) => {
            if (event.key === "Escape") onClose?.();
        };

        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, onClose]);

    const sizes = {
        sm: "max-w-md",
        md: "max-w-xl",
        lg: "max-w-2xl",
        xl: "max-w-4xl",
        full: "max-w-6xl",
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={(event) => {
                        if (
                            closeOnOverlay &&
                            event.target === event.currentTarget
                        ) {
                            onClose?.();
                        }
                    }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                        className={`relative my-auto w-full ${sizes[size] || sizes.md
                            } overflow-hidden rounded-2xl border border-main bg-surface shadow-2xl`}
                        initial={{ opacity: 0, y: 30, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                    >
                        <div className="flex items-start justify-between border-b border-main px-6 py-5">
                            <div>
                                <h2
                                    id="modal-title"
                                    className="font-display text-2xl font-semibold"
                                >
                                    {title}
                                </h2>

                                {description && (
                                    <p className="mt-1 text-sm text-muted">
                                        {description}
                                    </p>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close modal"
                                className="rounded-full border border-main p-2 transition hover:border-[#bd9957] hover:text-gold"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="max-h-[75vh] overflow-y-auto p-6">
                            {children}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
