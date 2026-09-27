import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";

export interface AnnouncementItem {
  id: string;
  titleEn: string;
  titleAm: string;
  bodyEn: string;
  bodyAm: string;
  priority: "high" | "normal";
  date: string;
  createdAt: string;
}

const ANNOUNCEMENTS_COLLECTION = "announcements";

/**
 * Fetch all announcements from Firestore
 */
export async function fetchAnnouncements(): Promise<AnnouncementItem[]> {
  try {
    const q = query(
      collection(db, ANNOUNCEMENTS_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    })) as AnnouncementItem[];
  } catch (err) {
    console.error("Error fetching announcements from Firestore:", err);
    return [];
  }
}

/**
 * Subscribe to announcements in real-time
 */
export function subscribeAnnouncements(
  callback: (announcements: AnnouncementItem[]) => void
): () => void {
  const q = query(
    collection(db, ANNOUNCEMENTS_COLLECTION),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const anns = snap.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      })) as AnnouncementItem[];
      callback(anns);
    },
    (err) => {
      console.error("Firestore announcements subscription error:", err);
      callback([]);
    }
  );
}

/**
 * Create an announcement in Firestore
 */
export async function createAnnouncement(
  data: Partial<AnnouncementItem>
): Promise<string> {
  const id = data.id || `ann-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const announcementDoc: AnnouncementItem = {
    id,
    titleEn: data.titleEn || "",
    titleAm: data.titleAm || data.titleEn || "",
    bodyEn: data.bodyEn || "",
    bodyAm: data.bodyAm || data.bodyEn || "",
    priority: data.priority || "normal",
    date: data.date || "Just now",
    createdAt: now,
  };

  await setDoc(doc(db, ANNOUNCEMENTS_COLLECTION, id), announcementDoc);
  return id;
}

/**
 * Delete an announcement from Firestore
 */
export async function deleteAnnouncement(id: string): Promise<void> {
  await deleteDoc(doc(db, ANNOUNCEMENTS_COLLECTION, id));
}
