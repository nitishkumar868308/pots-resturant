
import type { ReactNode } from "react";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import ToastProvider from "@/components/toast-provider";

export const metadata = {
  title: "Pots & Kettles | A Fine Dining Experience",
  description:
    "Discover exquisite cuisine, handcrafted dishes and an unforgettable fine dining experience at Pots & Kettles.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <ToastProvider />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
