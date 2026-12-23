"use client";

import React, { useEffect, useState } from "react";
import { auth, googleProvider, isFirebaseConfigured } from "@/firebase";
import { signInWithPopup, signOut } from "firebase/auth";
import { useStore } from "zustand";
import { store } from "@/zustand/store";
import Avatar from "../Social/Avatar";
import Icon from "../Social/Icon";
import { useDemo } from "../Social/Demo";

export default function Login() {
    const { user, fetchUsers } = useStore(store);
    const demo = useDemo();
    const isDemo = Boolean(demo);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        if (!isDemo) return fetchUsers();
    }, [fetchUsers, isDemo]);

    async function changeAccount() {
        if (!isFirebaseConfigured || busy) return;
        setError("");
        setBusy(true);
        try {
            if (user) await signOut(auth);
            else await signInWithPopup(auth, googleProvider);
        } catch {
            setError("Não foi possível concluir. Tente novamente.");
        } finally {
            setBusy(false);
        }
    }

    return <section className="account">
        {demo ? <><div className="account-person"><Avatar name="Você"/><div><strong>Visitante</strong><span>Modo demonstração</span></div></div><p className="account-description">Explore livremente sem conectar uma conta.</p></> : user ?
            <><div className="account-person"><Avatar testId="userImage" photo={user.photoURL ?? ""} name={user.displayName ?? "Você"}/><div><strong data-testid="userName">{user.displayName}</strong><span>Conta Google</span></div></div><button data-testid="logout" className="button button-outline" type="button" onClick={changeAccount} disabled={busy}><Icon name="logout" size={17}/> {busy ? "Aguarde…" : "Sair"}</button></> :
            <><h2>Entre na conversa.</h2><p className="account-description">Publique ideias, curta e responda outras pessoas usando sua conta Google.</p><button data-testid="loginBtn" className="button google-button" type="button" disabled={busy || !isFirebaseConfigured} onClick={changeAccount}><span className="google-mark" aria-hidden="true">G</span> {busy ? "Conectando…" : "Entrar com Google"}</button></>}
        {error && <p role="alert" className="field-error">{error}</p>}
    </section>;
}
