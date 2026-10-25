import { supabase } from "./supabase";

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

const MEMBERS_TABLE = "members";

/**
 * Fetch all members from Supabase
 */
export async function fetchMembers(): Promise<Member[]> {
  try {
    const { data, error } = await supabase
      .from(MEMBERS_TABLE)
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.warn("Supabase fetchMembers error:", error.message);
      return [];
    }

    return (data || []) as Member[];
  } catch (err) {
    console.error("Error fetching members from Supabase:", err);
    return [];
  }
}

/**
 * Subscribe to members in real-time
 */
export function subscribeMembers(
  callback: (members: Member[]) => void
): () => void {
  fetchMembers().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-members")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: MEMBERS_TABLE },
      async () => {
        const refreshed = await fetchMembers();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

/**
 * Create a new member in Supabase
 */
export async function createMember(data: Partial<Member>): Promise<string> {
  const id = data.id || `mem-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const memberDoc: Member = {
    id,
    name: data.name || "New Member",
    email: data.email || "",
    phone: data.phone || "",
    telegram: data.telegram || "",
    campus: data.campus || "ACT Central Campus",
    department: data.department || "General",
    year: data.year || "Year 1",
    ministryTeam: data.ministryTeam || "General Assembly",
    cellGroup: data.cellGroup || "Dorm Cell 1",
    role: data.role || "Member",
    joinedDate: data.joinedDate || new Date().toISOString().split("T")[0],
    status: data.status || "active",
    attendancePct: data.attendancePct ?? 100,
    createdAt: now,
  };

  const { error } = await supabase.from(MEMBERS_TABLE).upsert(memberDoc);
  if (error) {
    console.warn("Supabase createMember error:", error.message);
  }
  return id;
}

/**
 * Update member details in Supabase
 */
export async function updateMember(
  id: string,
  updates: Partial<Member>
): Promise<void> {
  const { error } = await supabase
    .from(MEMBERS_TABLE)
    .update(updates)
    .eq("id", id);

  if (error) {
    console.warn("Supabase updateMember error:", error.message);
  }
}

/**
 * Delete a member from Supabase
 */
export async function deleteMember(id: string): Promise<void> {
  const { error } = await supabase.from(MEMBERS_TABLE).delete().eq("id", id);
  if (error) {
    console.warn("Supabase deleteMember error:", error.message);
  }
}
