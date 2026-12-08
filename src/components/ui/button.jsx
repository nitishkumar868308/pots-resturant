
"use client";

import { LoaderCircle } from "lucide-react";

export default function Button({
    children,
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    type = "button",
    onClick,
    className = "",
    ...props
}) {
    const variants = {
        primary: "gold-button border border-transparent",
        outline: "outline-button bg-transparent",
        secondary: "border border-main bg-surface-soft hover:border-[#bd9957]",
        danger: "bg-red-600 text-white hover:bg-red-700",
        ghost: "bg-transparent hover:bg-surface-soft",
    };

    const sizes = {
        sm: "px-3 py-2 text-xs",
        md: "px-5 py-3 text-sm",
        lg: "px-7 py-4 text-base",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] || variants.primary
                } ${sizes[size] || sizes.md} ${className}`}
            {...props}
        >
            {loading && (
                <LoaderCircle size={17} className="animate-spin" />
            )}

            {children}
        </button>
    );
}
