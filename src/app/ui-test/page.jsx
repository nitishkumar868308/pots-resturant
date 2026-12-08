
"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CheckCircle2, ShoppingBag } from "lucide-react";

import Modal from "@/components/ui/modal";
import ConfirmModal from "@/components/ui/confirm-modal";
import Button from "@/components/ui/button";
import Loader from "@/components/ui/loader";
import Skeleton, {
    MenuCardSkeleton,
} from "@/components/ui/skeleton";
import FormInput from "@/components/ui/form-input";
import EmptyState from "@/components/ui/empty-state";

export default function UITestPage() {
    const [modalOpen, setModalOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState("");

    const handleConfirm = async () => {
        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 1200));

        setLoading(false);
        setConfirmOpen(false);
        toast.success("Action completed successfully!");
    };

    return (
        <main className="min-h-screen bg-main px-5 py-12 md:px-10">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12">
                    <p className="text-xs font-semibold tracking-[4px] text-gold">
                        COMPONENT LIBRARY
                    </p>

                    <h1 className="mt-3 font-display text-4xl font-semibold">
                        Pots & Kettles UI System
                    </h1>

                    <p className="mt-3 text-sm text-muted">
                        Testing reusable website components.
                    </p>
                </div>

                <section className="mb-10 rounded-2xl border border-main bg-surface p-6">
                    <h2 className="mb-5 font-display text-2xl">Buttons & Notifications</h2>

                    <div className="flex flex-wrap gap-3">
                        <Button onClick={() => toast.success("Welcome!")}>
                            Success Toast
                        </Button>

                        <Button
                            variant="outline"
                            onClick={() => toast.error("Something went wrong!")}
                        >
                            Error Toast
                        </Button>

                        <Button
                            variant="secondary"
                            onClick={() => setModalOpen(true)}
                        >
                            Open Modal
                        </Button>

                        <Button
                            variant="danger"
                            onClick={() => setConfirmOpen(true)}
                        >
                            Confirmation Modal
                        </Button>
                    </div>
                </section>

                <section className="mb-10 rounded-2xl border border-main bg-surface p-6">
                    <h2 className="mb-5 font-display text-2xl">Form Input</h2>

                    <div className="max-w-md">
                        <FormInput
                            label="Your Name"
                            name="name"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            icon={CheckCircle2}
                            required
                        />

                        <p className="mt-3 text-sm text-muted">
                            Entered name: {name || "Nothing entered yet"}
                        </p>
                    </div>
                </section>

                <section className="mb-10 rounded-2xl border border-main bg-surface p-6">
                    <h2 className="mb-5 font-display text-2xl">Loaders & Skeletons</h2>

                    <Loader text="Loading menu..." />

                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        <Skeleton className="h-32 w-full" />
                        <MenuCardSkeleton />
                    </div>
                </section>

                <section className="rounded-2xl border border-main bg-surface">
                    <EmptyState
                        title="Your cart is empty"
                        description="Explore our delicious menu and discover something special."
                        icon={ShoppingBag}
                        actionText="Explore Menu"
                        onAction={() => toast.success("Menu button works!")}
                    />
                </section>
            </div>

            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Welcome to Pots & Kettles"
                description="Experience fine dining with us."
            >
                <p className="text-sm leading-7 text-muted">
                    This is your reusable animated modal. It can display forms,
                    booking details, product information and more.
                </p>

                <Button
                    className="mt-6 w-full"
                    onClick={() => setModalOpen(false)}
                >
                    Close Modal
                </Button>
            </Modal>

            <ConfirmModal
                isOpen={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                onConfirm={handleConfirm}
                title="Confirm Action"
                description="Are you sure you want to continue with this action?"
                confirmText="Yes, Continue"
                loading={loading}
                variant="warning"
            />
        </main>
    );
}
