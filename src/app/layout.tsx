import React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Pulse · Conversas que conectam",
    icons: { icon: "/pulse.svg" },
    description: "Uma rede social em tempo real com Next.js, React e Firebase. Explore, publique e converse.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return <html lang="pt-BR" data-theme="dark"><body>{children}</body></html>;
}
