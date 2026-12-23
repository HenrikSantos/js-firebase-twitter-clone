"use client";

import React, { useId, useState } from "react";
import addComment from "@/api/addComment";
import { store } from "@/zustand/store";
import { useStore } from "zustand";
import { useDemo } from "../Social/Demo";

export default function CommentForm({ id }: { id: string }) {
    const [textArea, setTextArea] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const { user } = useStore(store);
    const demo = useDemo();
    const inputId = useId();

    async function handleAddComment() {
        const text = textArea.trim();
        if (!text || busy) return;
        if (demo) { demo.addComment(id, text); setTextArea("");

            return; }
        if (!user) { setError("Entre com Google para responder.");

            return; }
        setError("");
        setBusy(true);
        try {
            await addComment(id, text, user);
            setTextArea("");
        } catch { setError("Não foi possível responder. Tente novamente."); } finally { setBusy(false); }
    }

    return <form className="comment-form" onSubmit={e => { e.preventDefault(); void handleAddComment(); }}>
        <label htmlFor={inputId} className="sr-only">Sua resposta</label>
        <textarea id={inputId} data-testid="CommentTextArea" name="commentText" maxLength={280} placeholder="Escreva uma resposta…" value={textArea} onChange={e => { if (e.target.value.length <= 280) { setTextArea(e.target.value); setError(""); } }}/>
        {error && <p className="field-error" role="alert">{error}</p>}
        <div className="comment-actions"><span data-testid="textLegthCounter" className="counter">{textArea.length}/280</span><button data-testid="addCommentBtn" className="button button-outline" type="submit" disabled={!textArea.trim() || busy}>{busy ? "Enviando…" : "Responder"}</button></div>
    </form>;
}
