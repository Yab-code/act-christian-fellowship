import { supabase } from "./supabase";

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

const EVENTS_TABLE = "events";
const RSVPS_TABLE = "event_rsvps";

/**
 * Fetch all events from Supabase
 */
export async function fetchEvents(): Promise<EventItem[]> {
  try {
    const { data, error } = await supabase
      .from(EVENTS_TABLE)
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.warn("Supabase fetchEvents error:", error.message);
      return [];
    }

    return (data || []).map((d: any) => ({
      id: d.id,
      ...d,
      dateStr: d.dateStr || d.date || "Upcoming",
      date: d.date || d.dateStr || "Upcoming",
    })) as EventItem[];
  } catch (err) {
    console.error("Error fetching events from Supabase:", err);
    return [];
  }
}

/**
 * Subscribe to events in real-time
 */
export function subscribeEvents(
  callback: (events: EventItem[]) => void
): () => void {
  // Initial load
  fetchEvents().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-events")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: EVENTS_TABLE },
      async () => {
        const refreshed = await fetchEvents();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

/**
 * Create an event in Supabase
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

  const { error } = await supabase.from(EVENTS_TABLE).upsert(eventDoc);
  if (error) {
    console.warn("Supabase createEvent error:", error.message);
  }
  return id;
}

/**
 * Update event details in Supabase
 */
export async function updateEvent(
  id: string,
  updates: Partial<EventItem>
): Promise<void> {
  const { error } = await supabase
    .from(EVENTS_TABLE)
    .update(updates as Record<string, unknown>)
    .eq("id", id);

  if (error) {
    console.warn("Supabase updateEvent error:", error.message);
  }
}

/**
 * Delete an event from Supabase
 */
export async function deleteEvent(id: string): Promise<void> {
  const { error } = await supabase.from(EVENTS_TABLE).delete().eq("id", id);
  if (error) {
    console.warn("Supabase deleteEvent error:", error.message);
  }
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

  const { error } = await supabase.from(RSVPS_TABLE).insert(rsvpDoc);
  if (error) {
    console.warn("Supabase submitEventRSVP error:", error.message);
  }
  return id;
}
