import { create } from "zustand";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { User, onAuthStateChanged } from "firebase/auth";
import { IPostCard } from "@/interface/IPostCard";
import db, { auth, isFirebaseConfigured } from "@/firebase";

interface IStore {
    posts: IPostCard[];
    loading: boolean;
    error: string | null;
    fetchPosts: () => void | (() => void);
    user: User | null;
    fetchUsers: () => void | (() => void);
}

export const store = create<IStore>((set) => ({
    posts: [],
    loading: isFirebaseConfigured,
    error: null,
    user: null,
    fetchUsers: () => {
        if (!isFirebaseConfigured) return;

        return onAuthStateChanged(auth, (currentUser) => {
            set({ user: currentUser });
        });
    },
    fetchPosts: () => {
        if (!isFirebaseConfigured) return;
        set({ loading: true, error: null });

        return onSnapshot(query(collection(db, "posts"), orderBy("createdAt", "desc")), (snapshot) => {
            const posts: IPostCard[] = [];
            snapshot.forEach((doc) => {
                const data = doc.data();
                posts.push({
                    id: doc.id,
                    postText: data.postText ?? "",
                    photoURL: data.user?.photoURL ?? "",
                    displayName: data.user?.displayName ?? "Usuário",
                    createdAt: typeof data.createdAt === "number" ? data.createdAt : data.createdAt?.toMillis?.() ?? Date.now(),
                    comments: Array.isArray(data.comments) ? data.comments : [],
                    hearts: typeof data.hearts === "number" ? data.hearts : 0,
                });
            });
            set({ posts, loading: false, error: null });
        }, () => set({ loading: false, error: "Não foi possível carregar as publicações agora." }));
    }
}));
