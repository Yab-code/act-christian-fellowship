import { supabase } from "./supabase";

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

const ANNOUNCEMENTS_TABLE = "announcements";

/**
 * Fetch all announcements from Supabase
 */
export async function fetchAnnouncements(): Promise<AnnouncementItem[]> {
  try {
    const { data, error } = await supabase
      .from(ANNOUNCEMENTS_TABLE)
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.warn("Supabase fetchAnnouncements error:", error.message);
      return [];
    }

    return (data || []) as AnnouncementItem[];
  } catch (err) {
    console.error("Error fetching announcements from Supabase:", err);
    return [];
  }
}

/**
 * Subscribe to announcements in real-time
 */
export function subscribeAnnouncements(
  callback: (announcements: AnnouncementItem[]) => void
): () => void {
  // Initial load
  fetchAnnouncements().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-announcements")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: ANNOUNCEMENTS_TABLE },
      async () => {
        const refreshed = await fetchAnnouncements();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

/**
 * Create an announcement in Supabase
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

  const { error } = await supabase.from(ANNOUNCEMENTS_TABLE).upsert(announcementDoc);
  if (error) {
    console.warn("Supabase createAnnouncement error:", error.message);
  }
  return id;
}

/**
 * Delete an announcement from Supabase
 */
export async function deleteAnnouncement(id: string): Promise<void> {
  const { error } = await supabase.from(ANNOUNCEMENTS_TABLE).delete().eq("id", id);
  if (error) {
    console.warn("Supabase deleteAnnouncement error:", error.message);
  }
}
