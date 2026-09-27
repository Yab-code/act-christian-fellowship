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

export interface GalleryItem {
  id: string;
  title: string;
  caption?: string;
  category: string;
  location?: string;
  date: string;
  image: string;
  createdAt: string;
}

const GALLERY_COLLECTION = "gallery";

/**
 * Fetch all gallery items from Firestore
 */
export async function fetchGalleryItems(): Promise<GalleryItem[]> {
  try {
    const q = query(
      collection(db, GALLERY_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        ...d,
        title: d.title || d.caption || "Campus Moment",
        caption: d.caption || d.title || "Campus Moment",
      } as GalleryItem;
    });
  } catch (err) {
    console.error("Error fetching gallery items:", err);
    return [];
  }
}

/**
 * Subscribe to gallery items in real-time
 */
export function subscribeGalleryItems(
  callback: (items: GalleryItem[]) => void
): () => void {
  const q = query(
    collection(db, GALLERY_COLLECTION),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          ...d,
          title: d.title || d.caption || "Campus Moment",
          caption: d.caption || d.title || "Campus Moment",
        } as GalleryItem;
      });
      callback(items);
    },
    (err) => {
      console.error("Firestore gallery subscription error:", err);
      callback([]);
    }
  );
}

/**
 * Create a gallery photo item in Firestore
 */
export async function createGalleryItem(
  data: Partial<GalleryItem>
): Promise<string> {
  const id = data.id || `img-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const itemDoc: GalleryItem = {
    id,
    title: data.title || data.caption || "Campus Photo",
    caption: data.caption || data.title || "Campus Photo",
    category: data.category || "Campus Life",
    location: data.location || "Campus Quad",
    date: data.date || "Just now",
    image: data.image || "/images/students_gathered.png",
    createdAt: now,
  };

  await setDoc(doc(db, GALLERY_COLLECTION, id), itemDoc);
  return id;
}

/**
 * Delete a gallery photo item from Firestore
 */
export async function deleteGalleryItem(id: string): Promise<void> {
  await deleteDoc(doc(db, GALLERY_COLLECTION, id));
}
