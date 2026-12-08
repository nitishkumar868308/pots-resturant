"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
    return (
        <Toaster
            position="top-right"
            reverseOrder={false}
            gutter={10}
            toastOptions={{
                duration: 3500,
                style: {
                    background: "#29251F",
                    color: "#FFFDF8",
                    borderRadius: "12px",
                    padding: "14px 18px",
                    fontSize: "14px",
                },
                success: {
                    iconTheme: {
                        primary: "#C5A15B",
                        secondary: "#FFFFFF",
                    },
                },
            }}
        />
    );
}