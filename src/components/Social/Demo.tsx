"use client";

import React, { createContext, useContext, useState } from "react";
import type { IPostCard } from "@/interface/IPostCard";

type DemoValue = {
    posts: IPostCard[];
    addPost: (content: string) => void;
    addComment: (id: string, content: string) => void;
    like: (id: string) => void;
    liked: string[];
};
const Context = createContext<DemoValue | null>(null);

const initialPosts: IPostCard[] = [
    { id: "demo-1", displayName: "Marina Costa", photoURL: "", postText: "De todas as coisas que aprendi construindo produtos, a mais importante é: comece simples, escute as pessoas e melhore um detalhe de cada vez. 🌿", createdAt: 1774208400000, hearts: 24, comments: [{ displayName: "Lucas Rocha", photoURL: "", commentText: "Cada pequena melhoria conta. Concordo muito!", createdAt: 1774210200000 }] },
    { id: "demo-2", displayName: "Lucas Rocha", photoURL: "", postText: "Experimentei montar um pequeno projeto com React e Firebase no fim de semana. É muito bom ver uma ideia tomar forma em tempo real. ✨\n\n#desenvolvimento #react", createdAt: 1774201200000, hearts: 18, comments: [] },
    { id: "demo-3", displayName: "Sofia Martins", photoURL: "", postText: "Uma pausa no meio do dia, um café e algumas ideias no papel. Às vezes a melhor parte de criar é sair um pouco da tela. ☕", createdAt: 1774194000000, hearts: 12, comments: [] },
    { id: "demo-4", displayName: "Daniel Nunes", photoURL: "", postText: "O que você está aprendendo esta semana? Vale compartilhar até os pequenos descobrimentos.\n\n#comunidade", createdAt: 1774186800000, hearts: 8, comments: [] },
];

export function DemoProvider({ children }: { children: React.ReactNode }) {
    const [posts, setPosts] = useState(initialPosts);
    const [liked, setLiked] = useState<string[]>([]);
    const value: DemoValue = {
        posts,
        liked,
        addPost: (postText) => setPosts(old => [{ id: `demo-${Date.now()}`, displayName: "Você", photoURL: "", postText, createdAt: Date.now(), hearts: 0, comments: [] }, ...old]),
        addComment: (id, commentText) => setPosts(old => old.map(p => p.id === id ? { ...p, comments: [...p.comments, { displayName: "Você", photoURL: "", commentText, createdAt: Date.now() }] } : p)),
        like: (id) => {
            const active = liked.includes(id);
            setLiked(old => active ? old.filter(x => x !== id) : [...old, id]);
            setPosts(old => old.map(p => p.id === id ? { ...p, hearts: p.hearts + (active ? -1 : 1) } : p));
        },
    };

    return <Context.Provider value={value}>{children}</Context.Provider>;
}

export const useDemo = () => useContext(Context);
