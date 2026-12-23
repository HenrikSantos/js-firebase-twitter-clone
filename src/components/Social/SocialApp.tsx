"use client";

import React, { useEffect, useState } from "react";
import { isFirebaseConfigured } from "@/firebase";
import Feed from "../Feed/Feed";
import Login from "../Login/Login";
import PostForm from "../PostForm/PostForm";
import Icon from "./Icon";
import { DemoProvider, useDemo } from "./Demo";

function Experience({ demo, setDemo }: { demo: boolean; setDemo: (value: boolean) => void }) {
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState<"recent" | "popular">("recent");
    const [dark, setDark] = useState(true);
    const demoContent = useDemo();
    useEffect(() => {
        const previous = window.localStorage.getItem("pulse-theme");
        if (previous === "light") setDark(false);
    }, []);
    useEffect(() => {
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        window.localStorage.setItem("pulse-theme", dark ? "dark" : "light");
    }, [dark]);

    function goHome() {
        setSearch("");
        setSort("recent");
        document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
    }

    function compose() {
        document.getElementById("composer")?.scrollIntoView({ behavior: "smooth", block: "center" });
        document.getElementById("postText")?.focus();
    }

    return <div className="social-shell">
        <aside className="sidebar">
            <a className="brand" href="#" onClick={goHome} aria-label="Pulse, página inicial"><span className="brand-symbol"><Icon name="sparkle" size={24}/></span><span>pulse<span className="brand-period">.</span></span></a>
            <span className="navigation-label">ESPAÇO SOCIAL</span>
            <nav className="nav-list" aria-label="Navegação">
                <button className="nav-item nav-active" onClick={goHome}><Icon name="home"/><span>Início</span></button>
                <button className="nav-item" onClick={() => (document.getElementById("feed-search")?.getBoundingClientRect().width ? document.getElementById("feed-search") : document.getElementById("feed-search-mobile"))?.focus()}><Icon name="search"/><span>Explorar</span></button>
                <button className="nav-item" onClick={() => { setSort("popular"); setSearch(""); document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" }); }}><Icon name="heart"/><span>Mais curtidos</span></button>
            </nav>
            <button className="button button-primary side-compose" onClick={compose}><Icon name="plus"/><span>Nova publicação</span></button>
            <div className="sidebar-bottom">
                <button className="nav-item" onClick={() => setDark(!dark)}><Icon name={dark ? "sun" : "moon"}/><span>{dark ? "Tema claro" : "Tema escuro"}</span></button>
                <div className="side-note"><span className="mini-dot"/> {demo ? "Demonstração local" : "Conectado ao Firebase"}</div>
            </div>
        </aside>
        <main className="timeline" id="timeline">
            <header className="timeline-header">
                <div><p className="eyebrow">SUA LINHA DO TEMPO</p><h1>Início<span>.</span></h1><p className="muted">Ideias, pessoas e conversas em um só lugar.</p></div>
                <button className="mobile-theme" aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"} onClick={() => setDark(!dark)}><Icon name={dark ? "sun" : "moon"}/></button>
            </header>
            <div className="mobile-account"><Login/></div>
            {demo && <div className="demo-notice"><Icon name="info" size={17}/><p><strong>Modo demonstração</strong> · Conteúdo ilustrativo. Suas interações são locais e não são publicadas na rede.</p></div>}
            <PostForm/>
            <div className="feed-toolbar">
                <div className="tab-list" aria-label="Ordenação do feed">
                    <button type="button" aria-pressed={sort === "recent"} className={sort === "recent" ? "tab active" : "tab"} onClick={() => setSort("recent")}>Recentes</button>
                    <button type="button" aria-pressed={sort === "popular"} className={sort === "popular" ? "tab active" : "tab"} onClick={() => setSort("popular")}>Mais curtidos</button>
                </div>
                <span className="feed-count">{demoContent ? `${demoContent.posts.length  } publicações` : "Em tempo real"}</span>
            </div>
            <label className="search-box inline-search"><Icon name="search" size={19}/><input id="feed-search-mobile" placeholder="Buscar no feed" aria-label="Buscar no feed" value={search} onChange={e => setSearch(e.target.value)}/></label>
            <Feed search={search} sort={sort}/>
        </main>
        <aside className="right-rail">
            <label className="search-box"><Icon name="search" size={19}/><input id="feed-search" placeholder="Buscar publicações" aria-label="Buscar publicações" value={search} onChange={e => setSearch(e.target.value)}/>{search && <button className="clear-search" onClick={() => setSearch("")} aria-label="Limpar busca">×</button>}</label>
            <div className="account-card panel"><p className="eyebrow">SUA CONTA</p><Login/></div>
            <section className="panel about-panel"><div className="panel-title"><h2>O que é o Pulse?</h2><Icon name="sparkle" size={19}/></div><p>Um pequeno projeto de rede social, criado para explorar conversas, conexões e dados em tempo real.</p><div className="tech-tags"><span>Next.js</span><span>Firebase</span><span>React</span></div><a target="_blank" rel="noreferrer" href="https://github.com/HenrikSantos/js-firebase-twitter-clone" className="text-link">Ver código-fonte <Icon name="arrow" size={16}/></a></section>
            <section className="panel tips-panel"><p className="eyebrow">EXPLORE</p><h2>Encontre sua conversa.</h2><p>Busque por palavras ou autores, ou veja as publicações que mais receberam curtidas.</p><button className="text-link" onClick={() => (document.getElementById("feed-search")?.getBoundingClientRect().width ? document.getElementById("feed-search") : document.getElementById("feed-search-mobile"))?.focus()}>Buscar no feed <Icon name="arrow" size={16}/></button></section>
            {isFirebaseConfigured && <button className="mode-button" onClick={() => { setSearch(""); setDemo(!demo); }}>{demo ? "Voltar ao feed real" : "Experimentar modo demonstração"}</button>}
            <footer className="rail-footer">Um projeto de <a target="_blank" rel="noreferrer" href="https://henriksantos.github.io/">Henrik Santos</a><br/>Projeto independente · Não afiliado ao X</footer>
        </aside>
        <nav className="bottom-nav" aria-label="Navegação móvel">
            <button aria-label="Início" onClick={goHome}><Icon name="home"/></button><button aria-label="Buscar" onClick={() => document.getElementById("feed-search-mobile")?.focus()}><Icon name="search"/></button><button className="bottom-compose" aria-label="Nova publicação" onClick={compose}><Icon name="plus"/></button><button aria-label={dark ? "Tema claro" : "Tema escuro"} onClick={() => setDark(!dark)}><Icon name={dark ? "sun" : "moon"}/></button>
        </nav>
        {isFirebaseConfigured && <button className="mobile-mode" onClick={() => setDemo(!demo)}>{demo ? "Voltar ao feed real" : "Modo demonstração"}</button>}
    </div>;
}

export default function SocialApp({ initialDemo = false }: { initialDemo?: boolean }) {
    const [demo, setDemo] = useState(initialDemo || !isFirebaseConfigured);

    return demo ? <DemoProvider><Experience demo={demo} setDemo={setDemo}/></DemoProvider> : <Experience demo={demo} setDemo={setDemo}/>;
}
