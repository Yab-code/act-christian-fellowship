import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  increment,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";

export interface PrayerRequest {
  id: string;
  name: string;
  campus: string;
  topic: string;
  request: string;
  date: string;
  prayedCount: number;
  hasPrayed?: boolean;
  createdAt: string;
}

export interface BibleResource {
  id: string;
  title: string;
  category: string;
  badge: string;
  pages: string;
  image: string;
  desc: string;
  author: string;
  downloadUrl?: string;
  createdAt: string;
}

export interface ScriptureItem {
  id: string;
  reference: string;
  verseEn: string;
  verseAm: string;
  theme: string;
  createdAt: string;
}

const PRAYERS_COLLECTION = "prayer_requests";
const RESOURCES_COLLECTION = "bible_resources";
const SCRIPTURES_COLLECTION = "scriptures";

// PRAYER REQUESTS
export async function fetchPrayerRequests(): Promise<PrayerRequest[]> {
  try {
    const q = query(
      collection(db, PRAYERS_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    })) as PrayerRequest[];
  } catch (err) {
    console.error("Error fetching prayer requests:", err);
    return [];
  }
}

export function subscribePrayerRequests(
  callback: (prayers: PrayerRequest[]) => void
): () => void {
  const q = query(
    collection(db, PRAYERS_COLLECTION),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const prayers = snap.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      })) as PrayerRequest[];
      callback(prayers);
    },
    (err) => {
      console.error("Firestore prayer subscription error:", err);
      callback([]);
    }
  );
}

export async function submitPrayerRequest(
  data: Partial<PrayerRequest>
): Promise<string> {
  const id = `prayer-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const prayerDoc: PrayerRequest = {
    id,
    name: data.name || "Anonymous Student",
    campus: data.campus || "North Campus",
    topic: data.topic || "Prayer Request",
    request: data.request || "",
    date: "Just now",
    prayedCount: 1,
    createdAt: now,
  };

  await setDoc(doc(db, PRAYERS_COLLECTION, id), prayerDoc);
  return id;
}

export async function incrementPrayerCount(id: string): Promise<void> {
  await updateDoc(doc(db, PRAYERS_COLLECTION, id), {
    prayedCount: increment(1),
  });
}

export async function deletePrayerRequest(id: string): Promise<void> {
  await deleteDoc(doc(db, PRAYERS_COLLECTION, id));
}

// BIBLE RESOURCES
export async function fetchBibleResources(): Promise<BibleResource[]> {
  try {
    const q = query(
      collection(db, RESOURCES_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    })) as BibleResource[];
  } catch (err) {
    console.error("Error fetching bible resources:", err);
    return [];
  }
}

export function subscribeBibleResources(
  callback: (resources: BibleResource[]) => void
): () => void {
  const q = query(
    collection(db, RESOURCES_COLLECTION),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const resources = snap.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      })) as BibleResource[];
      callback(resources);
    },
    (err) => {
      console.error("Firestore resources subscription error:", err);
      callback([]);
    }
  );
}

export async function createBibleResource(
  data: Partial<BibleResource>
): Promise<string> {
  const id = data.id || `res-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const resDoc: BibleResource = {
    id,
    title: data.title || "Study Guide",
    category: data.category || "Bible Study Guides",
    badge: data.badge || "Featured Study",
    pages: data.pages || "10 Pages",
    image: data.image || "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
    desc: data.desc || "",
    author: data.author || "ACT Pastoral Ministry",
    downloadUrl: data.downloadUrl || "#",
    createdAt: now,
  };

  await setDoc(doc(db, RESOURCES_COLLECTION, id), resDoc);
  return id;
}

export async function deleteBibleResource(id: string): Promise<void> {
  await deleteDoc(doc(db, RESOURCES_COLLECTION, id));
}

// SCRIPTURES
export async function fetchScriptures(): Promise<ScriptureItem[]> {
  try {
    const q = query(
      collection(db, SCRIPTURES_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    })) as ScriptureItem[];
  } catch (err) {
    console.error("Error fetching scriptures:", err);
    return [];
  }
}

export function subscribeScriptures(
  callback: (items: ScriptureItem[]) => void
): () => void {
  const q = query(
    collection(db, SCRIPTURES_COLLECTION),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      })) as ScriptureItem[];
      callback(items);
    },
    (err) => {
      console.error("Firestore scriptures subscription error:", err);
      callback([]);
    }
  );
}

export async function createScripture(
  data: Partial<ScriptureItem>
): Promise<string> {
  const id = data.id || `sc-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const scDoc: ScriptureItem = {
    id,
    reference: data.reference || "",
    verseEn: data.verseEn || "",
    verseAm: data.verseAm || data.verseEn || "",
    theme: data.theme || "Faith & Fellowship",
    createdAt: now,
  };

  await setDoc(doc(db, SCRIPTURES_COLLECTION, id), scDoc);
  return id;
}

export async function deleteScripture(id: string): Promise<void> {
  await deleteDoc(doc(db, SCRIPTURES_COLLECTION, id));
}
