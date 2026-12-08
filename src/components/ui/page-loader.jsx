
"use client";

import { motion } from "framer-motion";
import Loader from "./loader";

export default function PageLoader({
    message = "Preparing your experience...",
}) {
    return (
        <motion.div
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#bd9957] font-display text-3xl text-gold">
                P<span className="text-xl">&</span>K
            </div>

            <div className="font-display text-2xl font-semibold">
                Pots & Kettles
            </div>

            <div className="mt-5">
                <Loader size={24} text={message} />
            </div>
        </motion.div>
    );
}
