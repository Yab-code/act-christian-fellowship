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

export interface Application {
  id: string;
  name: string; // for display compatibility
  fullName: string;
  email: string;
  phone: string;
  telegram?: string;
  campus: string;
  department: string;
  year: string;
  yearOfStudy: string;
  gender?: string;
  faithJourney?: string;
  interests?: string[];
  testimony?: string;
  notes?: string;
  appliedDate?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

const APPLICATIONS_COLLECTION = "applications";

/**
 * Fetch all applications from Firestore
 */
export async function fetchApplications(): Promise<Application[]> {
  try {
    const q = query(
      collection(db, APPLICATIONS_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const data = docSnap.data();
      const fullName = data.fullName || data.name || "Anonymous";
      return {
        id: docSnap.id,
        ...data,
        name: fullName,
        fullName,
        year: data.year || data.yearOfStudy || "Year 1",
        yearOfStudy: data.yearOfStudy || data.year || "Year 1",
      } as Application;
    });
  } catch (err) {
    console.error("Error fetching applications from Firestore:", err);
    return [];
  }
}

/**
 * Real-time listener for applications
 */
export function subscribeApplications(
  callback: (apps: Application[]) => void
): () => void {
  const q = query(
    collection(db, APPLICATIONS_COLLECTION),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const apps = snap.docs.map((docSnap) => {
        const data = docSnap.data();
        const fullName = data.fullName || data.name || "Anonymous";
        return {
          id: docSnap.id,
          ...data,
          name: fullName,
          fullName,
          year: data.year || data.yearOfStudy || "Year 1",
          yearOfStudy: data.yearOfStudy || data.year || "Year 1",
        } as Application;
      });
      callback(apps);
    },
    (err) => {
      console.error("Firestore applications subscription error:", err);
      callback([]);
    }
  );
}

/**
 * Submit a new student application to Firestore
 */
export async function submitApplication(
  data: Partial<Application>
): Promise<string> {
  const id = `APP-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toISOString();
  const fullName = data.fullName || data.name || "";

  const applicationDoc: Application = {
    id,
    fullName,
    name: fullName,
    email: data.email || "",
    phone: data.phone || "",
    telegram: data.telegram || "",
    campus: data.campus || "ACT Central University",
    department: data.department || "General",
    year: data.year || data.yearOfStudy || "Year 1",
    yearOfStudy: data.yearOfStudy || data.year || "Year 1",
    gender: data.gender || "Not Specified",
    faithJourney: data.faithJourney || "",
    interests: data.interests || [],
    notes: data.notes || data.testimony || "",
    testimony: data.testimony || data.notes || "",
    appliedDate: "Just now",
    status: "pending",
    createdAt: now,
  };

  await setDoc(doc(db, APPLICATIONS_COLLECTION, id), applicationDoc);
  return id;
}

/**
 * Update application status (approve or reject) in Firestore
 */
export async function updateApplicationStatus(
  id: string,
  status: "approved" | "rejected",
  reviewerEmail: string
): Promise<void> {
  const now = new Date().toISOString();
  await updateDoc(doc(db, APPLICATIONS_COLLECTION, id), {
    status,
    reviewedBy: reviewerEmail,
    reviewedAt: now,
  });
}

/**
 * Delete an application from Firestore
 */
export async function deleteApplication(id: string): Promise<void> {
  await deleteDoc(doc(db, APPLICATIONS_COLLECTION, id));
}
