import React from "react";
import Image from "next/image";

export default function Avatar({ name = "", photo = "", size = 44, testId }: { name?: string; photo?: string; size?: number; testId?: string }) {
    const initials = name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase() || "?";
    const color = Array.from(name).reduce((sum, char) => sum + char.charCodeAt(0), 0) % 5;

    return <span className={`avatar ${["avatar-tone-0","avatar-tone-1","avatar-tone-2","avatar-tone-3","avatar-tone-4"][color]}`} style={{ width: size, height: size }} data-testid={testId}>
        {photo ? <Image unoptimized src={photo} width={size} height={size} alt="" /> : initials}
    </span>;
}
