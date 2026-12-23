import db, { isFirebaseConfigured } from "@/firebase";
import { doc, arrayUnion, updateDoc } from "firebase/firestore";
import { User } from "firebase/auth";

export default async function addComment(id: string, commentText: string, user: User) {
    if (!isFirebaseConfigured || !user || !commentText.trim() || commentText.length > 280) return;
    await updateDoc(doc(db, "posts", id), { comments: arrayUnion({
        commentText,
        createdAt: Date.now(),
        photoURL: user.photoURL ?? "",
        displayName: user.displayName ?? "Usuário"
    }) });
}
