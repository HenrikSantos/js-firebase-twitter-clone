"use client";

import React, { useEffect } from "react";
import PostCard from "../PostCard/PostCard";
import { useStore } from "zustand";
import { store } from "@/zustand/store";
import { useDemo } from "../Social/Demo";
import Icon from "../Social/Icon";

export default function Feed({ search = "", sort = "recent" }: { search?: string; sort?: "recent" | "popular" }) {
    const { posts, fetchPosts, loading, error } = useStore(store);
    const demo = useDemo();
    const isDemo = Boolean(demo);

    useEffect(() => {
        if (!isDemo) return fetchPosts();
    }, [fetchPosts, isDemo]);

    const matched = (demo?.posts ?? posts).filter(post => `${post.displayName} ${post.postText}`.toLowerCase().includes(search.trim().toLowerCase()));
    if (sort === "popular") matched.sort((a, b) => b.hearts - a.hearts);

    return <section data-testid="feed" aria-live="polite" className="feed">
        {!demo && loading && <div className="empty-state" role="status"><span className="spinner"/> Carregando suas publicações…</div>}
        {!demo && error && <div className="empty-state" role="alert"><Icon name="info"/><p>{error}</p></div>}
        {(isDemo || !loading && !error) && matched.length === 0 && <div className="empty-state"><Icon name={search ? "search" : "comment"}/><h3>{search ? "Nada por aqui" : "A conversa começa aqui"}</h3><p>{search ? "Tente buscar outra palavra ou pessoa." : "Seja a primeira pessoa a compartilhar uma ideia."}</p></div>}
        {matched.map(post => <PostCard key={post.id} post={post}/>)}
    </section>;
}
