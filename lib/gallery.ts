import { supabase } from "./supabase";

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

const GALLERY_TABLE = "gallery";

/**
 * Fetch all gallery items from Supabase
 */
export async function fetchGalleryItems(): Promise<GalleryItem[]> {
  try {
    const { data, error } = await supabase
      .from(GALLERY_TABLE)
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.warn("Supabase fetchGalleryItems error:", error.message);
      return [];
    }

    return (data || []).map((d: any) => ({
      id: d.id,
      ...d,
      title: d.title || d.caption || "Campus Moment",
      caption: d.caption || d.title || "Campus Moment",
    })) as GalleryItem[];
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
  // Initial load
  fetchGalleryItems().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-gallery")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: GALLERY_TABLE },
      async () => {
        const refreshed = await fetchGalleryItems();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

/**
 * Create a gallery photo item in Supabase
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

  const { error } = await supabase.from(GALLERY_TABLE).upsert(itemDoc);
  if (error) {
    console.warn("Supabase createGalleryItem error:", error.message);
  }
  return id;
}

/**
 * Delete a gallery photo item from Supabase
 */
export async function deleteGalleryItem(id: string): Promise<void> {
  const { error } = await supabase.from(GALLERY_TABLE).delete().eq("id", id);
  if (error) {
    console.warn("Supabase deleteGalleryItem error:", error.message);
  }
}
