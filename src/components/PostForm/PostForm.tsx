"use client";

import React, { useRef, useState } from "react";
import addPost from "@/api/addPost";
import { store } from "@/zustand/store";
import { useStore } from "zustand";
import Avatar from "../Social/Avatar";
import Icon from "../Social/Icon";
import { useDemo } from "../Social/Demo";

export default function PostForm() {
    const [textArea, setTextArea] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const { user } = useStore(store);
    const demo = useDemo();
    const textAreaRef = useRef<HTMLTextAreaElement>(null);

    async function handlePost() {
        const text = textArea.trim();
        if (!text || text.length > 280 || busy) return;
        if (!user && !demo) { setError("Entre com Google para publicar.");

            return; }
        setError("");
        if (demo) { demo.addPost(text); setTextArea("");

            return; }
        if (!user) return;
        setBusy(true);
        try {
            await addPost(text, user);
            setTextArea("");
        } catch {
            setError("Não foi possível publicar. Sua mensagem foi preservada.");
        } finally {
            setBusy(false);
        }
    }

    return <form id="composer" className="composer panel" onSubmit={e => { e.preventDefault(); void handlePost(); }}>
        <div className="composer-row"><Avatar name={demo ? "Você" : user?.displayName ?? ""} photo={demo ? "" : user?.photoURL ?? ""} size={46}/>
            <div className="composer-content"><label className="composer-label" htmlFor="postText">O que está acontecendo?</label><textarea data-testid="formTextArea" id="postText" name="postText" maxLength={280} placeholder={demo ? "Compartilhe uma ideia…" : "Compartilhe algo com a comunidade…"} value={textArea} ref={textAreaRef} onChange={e => { if (e.target.value.length <= 280) { setTextArea(e.target.value); setError(""); } }}/></div>
        </div>
        {error && <p className="field-error" role="alert">{error}</p>}
        <div className="composer-footer"><span className="muted composer-hint"><Icon name="comment" size={16}/> {demo ? "Visível apenas nesta demonstração" : "Uma conversa aberta"}</span><div className="composer-actions"><span className={textArea.length === 280 ? "counter limit" : "counter"} data-testid="textLegthCounter">{textArea.length}/280</span><button data-testid="postBtn" className="button button-primary" type="submit" disabled={busy || !textArea.trim()}>{busy ? "Publicando…" : "Publicar"}<Icon name="arrow" size={16}/></button></div></div>
    </form>;
}
