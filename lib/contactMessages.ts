import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";

export interface MessageItem {
  id: string;
  sender: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  date: string;
  status: "unread" | "replied";
  replyText?: string;
  createdAt: string;
}

const MESSAGES_COLLECTION = "contact_messages";

/**
 * Fetch all contact messages from Firestore
 */
export async function fetchContactMessages(): Promise<MessageItem[]> {
  try {
    const q = query(
      collection(db, MESSAGES_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    })) as MessageItem[];
  } catch (err) {
    console.error("Error fetching contact messages from Firestore:", err);
    return [];
  }
}

/**
 * Subscribe to contact messages in real-time
 */
export function subscribeContactMessages(
  callback: (messages: MessageItem[]) => void
): () => void {
  const q = query(
    collection(db, MESSAGES_COLLECTION),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const msgs = snap.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      })) as MessageItem[];
      callback(msgs);
    },
    (err) => {
      console.error("Firestore contact messages subscription error:", err);
      callback([]);
    }
  );
}

/**
 * Send a contact message (from public contact form) to Firestore
 */
export async function sendContactMessage(
  data: Partial<MessageItem>
): Promise<string> {
  const id = `msg-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const msgDoc: MessageItem = {
    id,
    sender: data.sender || "Anonymous",
    email: data.email || "",
    phone: data.phone || "",
    subject: data.subject || "General Inquiry",
    message: data.message || "",
    date: "Just now",
    status: "unread",
    createdAt: now,
  };

  await setDoc(doc(db, MESSAGES_COLLECTION, id), msgDoc);
  return id;
}

/**
 * Reply to a contact message in Firestore
 */
export async function replyToContactMessage(
  id: string,
  replyText: string
): Promise<void> {
  await updateDoc(doc(db, MESSAGES_COLLECTION, id), {
    status: "replied",
    replyText,
  });
}

/**
 * Delete a contact message from Firestore
 */
export async function deleteContactMessage(id: string): Promise<void> {
  await deleteDoc(doc(db, MESSAGES_COLLECTION, id));
}
