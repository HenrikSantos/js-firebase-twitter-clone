import db, { isFirebaseConfigured } from "@/firebase";
import { doc, increment, updateDoc } from "firebase/firestore";
import { User } from "firebase/auth";

export default async function addHeart(id: string, user: User) {
    if (!isFirebaseConfigured || !user) return;
    await updateDoc(doc(db, "posts", id), { hearts: increment(1) });
}
