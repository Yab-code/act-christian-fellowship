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

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  telegram?: string;
  campus?: string;
  department: string;
  year: string;
  ministryTeam?: string;
  cellGroup?: string;
  role?: string;
  joinedDate: string;
  status: string;
  attendancePct?: number;
  createdAt: string;
}

const MEMBERS_COLLECTION = "members";

/**
 * Fetch all members from Firestore
 */
export async function fetchMembers(): Promise<Member[]> {
  try {
    const q = query(
      collection(db, MEMBERS_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    })) as Member[];
  } catch (err) {
    console.error("Error fetching members from Firestore:", err);
    return [];
  }
}

/**
 * Subscribe to members in real-time
 */
export function subscribeMembers(
  callback: (members: Member[]) => void
): () => void {
  const q = query(
    collection(db, MEMBERS_COLLECTION),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const members = snap.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      })) as Member[];
      callback(members);
    },
    (err) => {
      console.error("Firestore members subscription error:", err);
      callback([]);
    }
  );
}

/**
 * Create a new member in Firestore
 */
export async function createMember(
  data: Partial<Member>
): Promise<string> {
  const id = data.id || `MEM-${Date.now().toString(36).toUpperCase()}`;
  const now = new Date().toISOString();

  const memberDoc: Member = {
    id,
    name: data.name || "",
    email: data.email || "",
    phone: data.phone || "",
    telegram: data.telegram || "",
    campus: data.campus || "ACT Central University",
    department: data.department || "General",
    year: data.year || "Year 1",
    ministryTeam: data.ministryTeam || "General Fellowship",
    cellGroup: data.cellGroup || "Campus Fellowship",
    role: data.role || "Member",
    joinedDate: data.joinedDate || new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
    status: data.status || "active",
    attendancePct: data.attendancePct ?? 100,
    createdAt: now,
  };

  await setDoc(doc(db, MEMBERS_COLLECTION, id), memberDoc);
  return id;
}

/**
 * Update member details in Firestore
 */
export async function updateMember(
  id: string,
  updates: Partial<Member>
): Promise<void> {
  await updateDoc(doc(db, MEMBERS_COLLECTION, id), updates as Record<string, unknown>);
}

/**
 * Delete a member from Firestore
 */
export async function deleteMember(id: string): Promise<void> {
  await deleteDoc(doc(db, MEMBERS_COLLECTION, id));
}
