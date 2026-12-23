import React from "react";

type Name = "home" | "search" | "heart" | "comment" | "share" | "arrow" | "plus" | "sun" | "moon" | "sparkle" | "menu" | "check" | "logout" | "info";
const paths: Record<Name, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    heart: <path d="M20.8 8.6c0 4.1-8.8 9.4-8.8 9.4S3.2 12.7 3.2 8.6c0-5 6.1-6.7 8.8-2.4 2.7-4.3 8.8-2.6 8.8 2.4Z"/>,
    comment: <path d="M20 11.5a8 8 0 0 1-8.2 8H4l2.3-4.4A7.5 7.5 0 0 1 4 11.5a8 8 0 1 1 16 0Z"/>,
    share: <><path d="M12 16V3m-4 4 4-4 4 4M5 13v7h14v-7"/></>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
    moon: <path d="M19.5 15A8.7 8.7 0 0 1 9 4.5 8.8 8.8 0 1 0 19.5 15Z"/>,
    sparkle: <><path d="M12 2 14.1 9.9 22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1Z"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    logout: <><path d="M11 4H4v16h7m3-13 5 5-5 5M9 12h10"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v1"/></>
};

export default function Icon({ name, size = 21, fill = "none" }: { name: Name; size?: number; fill?: string }) {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
