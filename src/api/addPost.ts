import db, { isFirebaseConfigured } from "@/firebase";
import { User } from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export default async function addPost(textArea: string, user: User) {
    if (!isFirebaseConfigured || !user || !textArea.trim() || textArea.length > 280) return;
    await addDoc(collection(db, "posts"), {
        postText: textArea,
        createdAt: serverTimestamp(),
        user: { uid: user.uid, displayName: user.displayName, photoURL: user.photoURL },
        hearts: 0,
        comments: []
    });
}
