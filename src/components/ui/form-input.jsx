
"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function FormInput({
    label,
    name,
    type = "text",
    placeholder,
    value,
    onChange,
    onBlur,
    error,
    touched,
    required = false,
    disabled = false,
    icon: Icon,
    className = "",
    ...props
}) {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType =
        isPassword && showPassword ? "text" : type;

    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label
                    htmlFor={name}
                    className="mb-2 block text-sm font-medium"
                >
                    {label}

                    {required && (
                        <span className="ml-1 text-red-500">*</span>
                    )}
                </label>
            )}

            <div
                className={`flex items-center gap-3 rounded-xl border bg-main px-4 transition focus-within:border-[#bd9957] ${error && touched
                        ? "border-red-500"
                        : "border-main"
                    } ${disabled ? "opacity-60" : ""}`}
            >
                {Icon && <Icon size={18} className="shrink-0 text-muted" />}

                <input
                    id={name}
                    name={name}
                    type={inputType}
                    value={value ?? ""}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                    className="min-w-0 w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-muted"
                    {...props}
                />

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="shrink-0 text-muted hover:text-gold"
                    >
                        {showPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>
                )}
            </div>

            {error && touched && (
                <p className="mt-1.5 text-xs text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}
