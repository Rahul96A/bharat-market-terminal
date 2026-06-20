import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bharat Market Terminal",
  description: "NSE/BSE-ready terminal UI with real-time quote streaming and dummy portfolio."
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[rgb(var(--terminal-bg))] text-[rgb(var(--terminal-text))]">
        {children}
      </body>
    </html>
  );
}
