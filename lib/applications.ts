import { supabase } from "./supabase";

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

const APPLICATIONS_TABLE = "applications";

/**
 * Fetch all applications from Supabase
 */
export async function fetchApplications(): Promise<Application[]> {
  try {
    const { data, error } = await supabase
      .from(APPLICATIONS_TABLE)
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.warn("Supabase fetchApplications error:", error.message);
      return [];
    }

    return (data || []).map((data: any) => {
      const fullName = data.fullName || data.name || "Anonymous";
      return {
        id: data.id,
        ...data,
        name: fullName,
        fullName,
        year: data.year || data.yearOfStudy || "Year 1",
        yearOfStudy: data.yearOfStudy || data.year || "Year 1",
      } as Application;
    });
  } catch (err) {
    console.error("Error fetching applications from Supabase:", err);
    return [];
  }
}

/**
 * Subscribe to applications in real-time
 */
export function subscribeApplications(
  callback: (applications: Application[]) => void
): () => void {
  fetchApplications().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-applications")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: APPLICATIONS_TABLE },
      async () => {
        const refreshed = await fetchApplications();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

/**
 * Submit an intake application
 */
export async function submitApplication(
  data: Partial<Application>
): Promise<string> {
  const id = `app-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
  const now = new Date().toISOString();
  const fullName = (data.fullName || data.name || "").trim();

  const newApp: Application = {
    id,
    name: fullName,
    fullName,
    email: (data.email || "").trim().toLowerCase(),
    phone: (data.phone || "").trim(),
    telegram: data.telegram?.trim() || "",
    campus: data.campus || "ACT Central Campus",
    department: data.department || "General",
    year: data.year || data.yearOfStudy || "Year 1",
    yearOfStudy: data.yearOfStudy || data.year || "Year 1",
    gender: data.gender || "Unspecified",
    faithJourney: data.faithJourney || "Seeking Fellowship",
    interests: data.interests || ["Worship & Prayer"],
    testimony: data.testimony || "",
    notes: data.notes || "",
    appliedDate: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    status: "pending",
    createdAt: now,
  };

  const { error } = await supabase.from(APPLICATIONS_TABLE).insert(newApp);
  if (error) {
    console.warn("Supabase submitApplication error:", error.message);
  }
  return id;
}

/**
 * Update application status (approve / reject)
 */
export async function updateApplicationStatus(
  id: string,
  status: "approved" | "rejected" | "pending",
  reviewerName?: string
): Promise<void> {
  const updates: Record<string, unknown> = {
    status,
    reviewedBy: reviewerName || "Super Administrator",
    reviewedAt: new Date().toISOString(),
  };

  const { error } = await supabase
    .from(APPLICATIONS_TABLE)
    .update(updates)
    .eq("id", id);

  if (error) {
    console.warn("Supabase updateApplicationStatus error:", error.message);
  }
}

/**
 * Delete an application
 */
export async function deleteApplication(id: string): Promise<void> {
  const { error } = await supabase.from(APPLICATIONS_TABLE).delete().eq("id", id);
  if (error) {
    console.warn("Supabase deleteApplication error:", error.message);
  }
}
