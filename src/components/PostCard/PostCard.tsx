"use client";

import React, { useState } from "react";
import CommentForm from "../CommentForm/CommentForm";
import addHeart from "@/api/addHeart";
import { IPostCard } from "@/interface/IPostCard";
import { useStore } from "zustand";
import { store } from "@/zustand/store";
import Avatar from "../Social/Avatar";
import Icon from "../Social/Icon";
import { useDemo } from "../Social/Demo";

function dateLabel(time: number) {
    if (!Number.isFinite(time)) return "";
    const date = new Date(time);

    return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short" }).format(date);
}

export default function PostCard({ post: { id, postText, photoURL, displayName, createdAt, comments, hearts } }: { post: IPostCard }) {
    const { user } = useStore(store);
    const demo = useDemo();
    const [replies, setReplies] = useState(comments.length > 0);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const [busy, setBusy] = useState(false);

    async function handleHeart() {
        if (demo) { demo.like(id);

            return; }
        if (!user) { setError("Entre com Google para curtir.");

            return; }
        if (busy) return;
        setBusy(true);
        setError("");
        try { await addHeart(id, user); } catch { setError("Não foi possível curtir."); } finally { setBusy(false); }
    }

    async function share() {
        if (demo) { setError("Publicações de demonstração não são compartilháveis.");

            return; }
        try {
            const url = new URL(window.location.href);
            url.hash = id;
            await window.navigator.clipboard.writeText(url.toString());
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch { setError("Não foi possível copiar o link."); }
    }

    const liked = demo?.liked.includes(id);

    return <article className="post-card" data-testid={id} id={id}>
        <div className="post-main">
            <Avatar name={displayName} photo={photoURL} testId="personImage" size={46}/>
            <div className="post-content"><div className="post-author"><strong data-testid="displayName">{displayName}</strong><time>{dateLabel(createdAt)}</time></div>
                <p data-testid="postText" className="post-text">{postText}</p>
                <div className="post-actions">
                    <button type="button" aria-label="Respostas" aria-expanded={replies} className={replies ? "post-action selected-action" : "post-action"} onClick={() => setReplies(!replies)}><Icon name="comment" size={19}/><span>{comments.length}</span></button>
                    <button type="button" aria-label="Curtir" aria-pressed={demo ? liked : undefined} data-testid="handleHeartButton" className={liked ? "post-action liked" : "post-action"} onClick={handleHeart} disabled={busy}><span data-testid="heartImage"><Icon name="heart" size={19} fill={liked ? "currentColor" : "none"}/></span><span data-testid="hearts">{hearts}</span></button>
                    <button type="button" className="post-action share-action" aria-label="Compartilhar" onClick={share}><Icon name={copied ? "check" : "share"} size={18}/><span>{copied ? "Copiado" : "Compartilhar"}</span></button>
                </div>
                {error && <p className="field-error" role="alert">{error}</p>}
                {replies && <div className="replies">{comments.length > 0 && <div data-testid="hrShowing" className="replies-title">Respostas</div>}
                    {comments.map(comment => <div className="reply" key={comment.createdAt}><Avatar name={comment.displayName} photo={comment.photoURL} size={32} testId={`commentphotoURL${comment.createdAt}`}/><div><strong data-testid={`comment${comment.displayName}`}>{comment.displayName}</strong><p data-testid={`commentTextPost${comment.createdAt}`}>{comment.commentText}</p></div></div>)}
                    <CommentForm id={id}/>
                </div>}
            </div>
        </div>
    </article>;
}
