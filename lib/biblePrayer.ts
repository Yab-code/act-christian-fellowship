import { supabase } from "./supabase";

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

const PRAYERS_TABLE = "prayer_requests";
const RESOURCES_TABLE = "bible_resources";
const SCRIPTURES_TABLE = "scriptures";

// PRAYER REQUESTS
export async function fetchPrayerRequests(): Promise<PrayerRequest[]> {
  try {
    const { data, error } = await supabase
      .from(PRAYERS_TABLE)
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.warn("Supabase fetchPrayerRequests error:", error.message);
      return [];
    }

    return (data || []) as PrayerRequest[];
  } catch (err) {
    console.error("Error fetching prayer requests:", err);
    return [];
  }
}

export function subscribePrayerRequests(
  callback: (prayers: PrayerRequest[]) => void
): () => void {
  fetchPrayerRequests().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-prayers")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: PRAYERS_TABLE },
      async () => {
        const refreshed = await fetchPrayerRequests();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

export async function submitPrayerRequest(
  data: Partial<PrayerRequest>
): Promise<string> {
  const id = `prayer-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const prayerDoc: PrayerRequest = {
    id,
    name: data.name || "Anonymous",
    campus: data.campus || "ACT Main Campus",
    topic: data.topic || "Spiritual Growth",
    request: data.request || "",
    date: data.date || "Today",
    prayedCount: 1,
    createdAt: now,
  };

  const { error } = await supabase.from(PRAYERS_TABLE).insert(prayerDoc);
  if (error) {
    console.warn("Supabase submitPrayerRequest error:", error.message);
  }
  return id;
}

export async function incrementPrayerCount(
  id: string,
  currentCount: number = 0
): Promise<void> {
  try {
    await supabase
      .from(PRAYERS_TABLE)
      .update({ prayedCount: currentCount + 1 })
      .eq("id", id);
  } catch (err) {
    console.warn("incrementPrayerCount error:", err);
  }
}

export async function deletePrayerRequest(id: string): Promise<void> {
  const { error } = await supabase.from(PRAYERS_TABLE).delete().eq("id", id);
  if (error) {
    console.warn("Supabase deletePrayerRequest error:", error.message);
  }
}

// BIBLE STUDY RESOURCES
export async function fetchBibleResources(): Promise<BibleResource[]> {
  try {
    const { data, error } = await supabase
      .from(RESOURCES_TABLE)
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.warn("Supabase fetchBibleResources error:", error.message);
      return [];
    }

    return (data || []) as BibleResource[];
  } catch (err) {
    console.error("Error fetching bible resources:", err);
    return [];
  }
}

export function subscribeBibleResources(
  callback: (resources: BibleResource[]) => void
): () => void {
  fetchBibleResources().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-resources")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: RESOURCES_TABLE },
      async () => {
        const refreshed = await fetchBibleResources();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

export async function createBibleResource(
  data: Partial<BibleResource>
): Promise<string> {
  const id = data.id || `resource-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const resourceDoc: BibleResource = {
    id,
    title: data.title || "",
    category: data.category || "General Study",
    badge: data.badge || "PDF Guide",
    pages: data.pages || "12 pages",
    image: data.image || "/images/students_worship.png",
    desc: data.desc || "",
    author: data.author || "ACT Pastoral Team",
    downloadUrl: data.downloadUrl || "#",
    createdAt: now,
  };

  const { error } = await supabase.from(RESOURCES_TABLE).upsert(resourceDoc);
  if (error) {
    console.warn("Supabase createBibleResource error:", error.message);
  }
  return id;
}

export async function deleteBibleResource(id: string): Promise<void> {
  const { error } = await supabase.from(RESOURCES_TABLE).delete().eq("id", id);
  if (error) {
    console.warn("Supabase deleteBibleResource error:", error.message);
  }
}

// SCRIPTURE DEVOTIONALS
export async function fetchScriptures(): Promise<ScriptureItem[]> {
  try {
    const { data, error } = await supabase
      .from(SCRIPTURES_TABLE)
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.warn("Supabase fetchScriptures error:", error.message);
      return [];
    }

    return (data || []) as ScriptureItem[];
  } catch (err) {
    console.error("Error fetching scriptures:", err);
    return [];
  }
}

export function subscribeScriptures(
  callback: (scriptures: ScriptureItem[]) => void
): () => void {
  fetchScriptures().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-scriptures")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: SCRIPTURES_TABLE },
      async () => {
        const refreshed = await fetchScriptures();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

export async function createScripture(
  data: Partial<ScriptureItem>
): Promise<string> {
  const id = data.id || `scripture-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const scriptureDoc: ScriptureItem = {
    id,
    reference: data.reference || "Psalm 23:1",
    verseEn: data.verseEn || "",
    verseAm: data.verseAm || data.verseEn || "",
    theme: data.theme || "Faith",
    createdAt: now,
  };

  const { error } = await supabase.from(SCRIPTURES_TABLE).upsert(scriptureDoc);
  if (error) {
    console.warn("Supabase createScripture error:", error.message);
  }
  return id;
}

export async function deleteScripture(id: string): Promise<void> {
  const { error } = await supabase.from(SCRIPTURES_TABLE).delete().eq("id", id);
  if (error) {
    console.warn("Supabase deleteScripture error:", error.message);
  }
}
