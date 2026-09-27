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

export interface EventItem {
  id: string;
  title: string;
  titleAm?: string;
  category: "upcoming" | "weekly" | "retreats" | "past" | string;
  campus: "north" | "downtown" | "west" | "all" | string;
  campusLabel?: string;
  dateStr: string;
  date?: string; // compatibility
  month?: string;
  day?: string;
  time: string;
  location: string;
  locationAm?: string;
  description: string;
  descriptionAm?: string;
  image?: string;
  speaker?: string;
  badge?: string;
  published: boolean;
  createdAt: string;
}

export interface EventRSVP {
  id: string;
  eventId: string;
  eventTitle: string;
  fullName: string;
  email: string;
  phone: string;
  campus: string;
  notes?: string;
  createdAt: string;
}

const EVENTS_COLLECTION = "events";
const RSVPS_COLLECTION = "event_rsvps";

/**
 * Fetch all events from Firestore
 */
export async function fetchEvents(): Promise<EventItem[]> {
  try {
    const q = query(
      collection(db, EVENTS_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        ...d,
        dateStr: d.dateStr || d.date || "Upcoming",
        date: d.date || d.dateStr || "Upcoming",
      } as EventItem;
    });
  } catch (err) {
    console.error("Error fetching events from Firestore:", err);
    return [];
  }
}

/**
 * Subscribe to events in real-time
 */
export function subscribeEvents(
  callback: (events: EventItem[]) => void
): () => void {
  const q = query(
    collection(db, EVENTS_COLLECTION),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const evts = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          ...d,
          dateStr: d.dateStr || d.date || "Upcoming",
          date: d.date || d.dateStr || "Upcoming",
        } as EventItem;
      });
      callback(evts);
    },
    (err) => {
      console.error("Firestore events subscription error:", err);
      callback([]);
    }
  );
}

/**
 * Create an event in Firestore
 */
export async function createEvent(
  data: Partial<EventItem>
): Promise<string> {
  const id = data.id || `evt-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const eventDoc: EventItem = {
    id,
    title: data.title || "",
    titleAm: data.titleAm || data.title || "",
    category: data.category || "upcoming",
    campus: data.campus || "all",
    campusLabel: data.campusLabel || "All Campuses",
    dateStr: data.dateStr || data.date || "Upcoming",
    date: data.date || data.dateStr || "Upcoming",
    month: data.month || "UPC",
    day: data.day || "25",
    time: data.time || "TBD",
    location: data.location || "Campus Chapel",
    locationAm: data.locationAm || data.location || "የግቢው ጸሎት ቤት",
    description: data.description || "",
    descriptionAm: data.descriptionAm || data.description || "",
    image: data.image || "/images/students_worship.png",
    speaker: data.speaker || "",
    badge: data.badge || "Gathering",
    published: data.published ?? true,
    createdAt: now,
  };

  await setDoc(doc(db, EVENTS_COLLECTION, id), eventDoc);
  return id;
}

/**
 * Update event details in Firestore
 */
export async function updateEvent(
  id: string,
  updates: Partial<EventItem>
): Promise<void> {
  await updateDoc(doc(db, EVENTS_COLLECTION, id), updates as Record<string, unknown>);
}

/**
 * Delete an event from Firestore
 */
export async function deleteEvent(id: string): Promise<void> {
  await deleteDoc(doc(db, EVENTS_COLLECTION, id));
}

/**
 * Submit an RSVP for an event
 */
export async function submitEventRSVP(
  rsvp: Partial<EventRSVP>
): Promise<string> {
  const id = `rsvp-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const rsvpDoc: EventRSVP = {
    id,
    eventId: rsvp.eventId || "",
    eventTitle: rsvp.eventTitle || "Fellowship Event",
    fullName: rsvp.fullName || "",
    email: rsvp.email || "",
    phone: rsvp.phone || "",
    campus: rsvp.campus || "ACT Central",
    notes: rsvp.notes || "",
    createdAt: now,
  };

  await setDoc(doc(db, RSVPS_COLLECTION, id), rsvpDoc);
  return id;
}
