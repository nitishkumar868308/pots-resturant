
"use client";

import { AlertTriangle, Trash2, CheckCircle2 } from "lucide-react";
import Modal from "./modal";
import Button from "./button";

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title = "Are you sure?",
    description = "Please confirm that you want to continue.",
    confirmText = "Confirm",
    cancelText = "Cancel",
    variant = "danger",
    loading = false,
}) {
    const isDanger = variant === "danger";

    return (
        <Modal
            isOpen={isOpen}
            onClose={loading ? undefined : onClose}
            title={title}
            size="sm"
            closeOnOverlay={!loading}
        >
            <div className="text-center">
                <div
                    className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${isDanger
                            ? "bg-red-500/10 text-red-500"
                            : "bg-amber-500/10 text-amber-600"
                        }`}
                >
                    {isDanger ? (
                        <Trash2 size={28} />
                    ) : (
                        <AlertTriangle size={28} />
                    )}
                </div>

                <p className="mt-5 text-sm leading-7 text-muted">
                    {description}
                </p>

                <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={loading}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        variant={isDanger ? "danger" : "primary"}
                        onClick={onConfirm}
                        loading={loading}
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
