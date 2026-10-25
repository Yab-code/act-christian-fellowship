import { supabase } from "./supabase";

export interface MessageItem {
  id: string;
  sender: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  date: string;
  status: "unread" | "replied";
  replyText?: string;
  createdAt: string;
}

const MESSAGES_TABLE = "contact_messages";

/**
 * Fetch all contact messages from Supabase
 */
export async function fetchContactMessages(): Promise<MessageItem[]> {
  try {
    const { data, error } = await supabase
      .from(MESSAGES_TABLE)
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.warn("Supabase fetchContactMessages error:", error.message);
      return [];
    }

    return (data || []) as MessageItem[];
  } catch (err) {
    console.error("Error fetching contact messages from Supabase:", err);
    return [];
  }
}

/**
 * Subscribe to contact messages in real-time
 */
export function subscribeContactMessages(
  callback: (messages: MessageItem[]) => void
): () => void {
  fetchContactMessages().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-messages")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: MESSAGES_TABLE },
      async () => {
        const refreshed = await fetchContactMessages();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

/**
 * Submit a contact message
 */
export async function submitContactMessage(
  data: Partial<MessageItem>
): Promise<string> {
  const id = `msg-${Date.now().toString(36)}`;
  const now = new Date().toISOString();

  const msgDoc: MessageItem = {
    id,
    sender: data.sender || "Campus Student",
    email: data.email || "",
    phone: data.phone || "",
    subject: data.subject || "General Inquiry",
    message: data.message || "",
    date: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    status: "unread",
    createdAt: now,
  };

  const { error } = await supabase.from(MESSAGES_TABLE).insert(msgDoc);
  if (error) {
    console.warn("Supabase submitContactMessage error:", error.message);
  }
  return id;
}

export const sendContactMessage = submitContactMessage;

/**
 * Mark message as replied
 */
export async function markMessageReplied(
  id: string,
  replyText?: string
): Promise<void> {
  const updates: Record<string, unknown> = {
    status: "replied",
    replyText: replyText || "Replied by Admin",
  };

  const { error } = await supabase
    .from(MESSAGES_TABLE)
    .update(updates)
    .eq("id", id);

  if (error) {
    console.warn("Supabase markMessageReplied error:", error.message);
  }
}

export const replyToContactMessage = markMessageReplied;

/**
 * Delete a message
 */
export async function deleteContactMessage(id: string): Promise<void> {
  const { error } = await supabase.from(MESSAGES_TABLE).delete().eq("id", id);
  if (error) {
    console.warn("Supabase deleteContactMessage error:", error.message);
  }
}
