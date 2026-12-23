import React from "react";
import Link from "next/link";
import Login from "@/components/Login/Login";
import DeveloperCredit from "@/components/Social/DeveloperCredit";
import { isFirebaseConfigured } from "@/firebase";

export default function Auth() {
    return <main className="auth-page"><section className="panel auth-panel"><Link className="text-link" href="/">← Voltar ao início</Link><h1>Bem-vindo ao Pulse.</h1>{isFirebaseConfigured ? <Login/> : <p>O projeto está em modo demonstração. <Link className="text-link" href="/">Explore o feed local.</Link></p>}<DeveloperCredit className="auth-credit"/></section></main>;
}
