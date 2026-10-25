import { supabase } from "./supabase";
import { AuditLog, UserRole } from "@/types/admin";
import { PermissionModule } from "@/types/permissions";

const AUDIT_LOGS_TABLE = "audit_logs";
const LOCAL_STORAGE_KEY = "act_audit_logs_cache";

export const INITIAL_AUDIT_LOGS: AuditLog[] = [];

export async function logAuditEvent(params: {
  actorUid: string;
  actorEmail: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  module: PermissionModule | "auth" | "system";
  targetId?: string;
  details: string;
  metadata?: Record<string, unknown>;
}): Promise<AuditLog> {
  const newLog: AuditLog = {
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    actorUid: params.actorUid,
    actorEmail: params.actorEmail,
    actorName: params.actorName,
    actorRole: params.actorRole,
    action: params.action,
    module: params.module,
    targetId: params.targetId,
    details: params.details,
    metadata: params.metadata,
    timestamp: new Date().toISOString(),
  };

  // 1. Try to record in Supabase
  try {
    if (typeof window !== "undefined" && supabase) {
      await supabase.from(AUDIT_LOGS_TABLE).insert({
        ...newLog,
        createdAt: new Date().toISOString(),
      });
    }
  } catch (err) {
    console.warn("Supabase audit log write deferred or offline, saving locally:", err);
  }

  // 2. Cache in localStorage for client responsiveness
  if (typeof window !== "undefined") {
    try {
      const existing = getLocalLogs();
      const updated = [newLog, ...existing].slice(0, 100);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore localStorage quota errors
    }
  }

  return newLog;
}

function getLocalLogs(): AuditLog[] {
  if (typeof window === "undefined") return INITIAL_AUDIT_LOGS;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_AUDIT_LOGS));
      return INITIAL_AUDIT_LOGS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_AUDIT_LOGS;
  }
}

/**
 * Fetch all audit logs
 */
export async function fetchAuditLogs(limitCount = 100): Promise<AuditLog[]> {
  try {
    if (typeof window !== "undefined" && supabase) {
      const { data, error } = await supabase
        .from(AUDIT_LOGS_TABLE)
        .select("*")
        .order("createdAt", { ascending: false })
        .limit(limitCount);

      if (!error && data && data.length > 0) {
        const logs = data as AuditLog[];
        if (typeof window !== "undefined") {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(logs));
        }
        return logs;
      }
    }
  } catch (err) {
    console.warn("Supabase fetchAuditLogs fell back to local cache:", err);
  }

  return getLocalLogs();
}

/**
 * Real-time subscription to Audit Logs
 */
export function subscribeAuditLogs(
  limitCountOrCallback: number | ((logs: AuditLog[]) => void),
  maybeCallback?: (logs: AuditLog[]) => void
): () => void {
  const limitCount =
    typeof limitCountOrCallback === "number" ? limitCountOrCallback : 100;
  const callback =
    typeof limitCountOrCallback === "function"
      ? limitCountOrCallback
      : maybeCallback || (() => {});

  fetchAuditLogs(limitCount).then((items) => callback(items));

  const channel = supabase
    .channel("realtime-audit-logs")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: AUDIT_LOGS_TABLE },
      async () => {
        const refreshed = await fetchAuditLogs(limitCount);
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
