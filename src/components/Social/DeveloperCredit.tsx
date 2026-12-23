"use client";

import React, { useEffect, useState } from "react";

export default function DeveloperCredit({ className = "" }: { className?: string }) {
    const [year, setYear] = useState<number>();

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return <footer className={`developer-credit ${className}`}>
        <span>Desenvolvido por <a target="_blank" rel="noreferrer" href="https://henriksantos.github.io/">Henrik Santos</a>{year ? ` · © ${year}` : ""}</span>
        <span>Projeto independente · Não afiliado ao X</span>
    </footer>;
}
