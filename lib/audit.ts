import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  serverTimestamp,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";
import { AuditLog, UserRole } from "@/types/admin";
import { PermissionModule } from "@/types/permissions";

const AUDIT_LOGS_COLLECTION = "auditLogs";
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

  // 1. Try to record in Firestore
  try {
    if (typeof window !== "undefined" && db) {
      await addDoc(collection(db, AUDIT_LOGS_COLLECTION), {
        ...newLog,
        createdAt: serverTimestamp(),
      });
    }
  } catch (err) {
    console.warn("Firestore audit log write deferred or offline, saving locally:", err);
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

export async function fetchAuditLogs(limitCount = 50): Promise<AuditLog[]> {
  try {
    if (typeof window !== "undefined" && db) {
      const q = query(
        collection(db, AUDIT_LOGS_COLLECTION),
        orderBy("createdAt", "desc"),
        limit(limitCount)
      );
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        return snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            actorUid: data.actorUid || "system",
            actorEmail: data.actorEmail || "unknown",
            actorName: data.actorName || "Unknown",
            actorRole: data.actorRole || "admin",
            action: data.action || "ACTION",
            module: data.module || "system",
            targetId: data.targetId,
            details: data.details || "",
            timestamp: data.createdAt?.toDate?.()?.toISOString() || data.timestamp || new Date().toISOString(),
          } as AuditLog;
        });
      }
      return [];
    }
  } catch (err) {
    console.warn("Could not fetch audit logs from Firestore:", err);
  }

  return [];
}

/**
 * Real-time subscription to audit logs in Firestore
 */
export function subscribeAuditLogs(
  limitCount = 50,
  callback: (logs: AuditLog[]) => void
): () => void {
  try {
    if (typeof window !== "undefined" && db) {
      const q = query(
        collection(db, AUDIT_LOGS_COLLECTION),
        orderBy("createdAt", "desc"),
        limit(limitCount)
      );
      return onSnapshot(
        q,
        (snapshot) => {
          const logs = snapshot.docs.map((docSnap) => {
            const data = docSnap.data();
            return {
              id: docSnap.id,
              actorUid: data.actorUid || "system",
              actorEmail: data.actorEmail || "unknown",
              actorName: data.actorName || "Unknown",
              actorRole: data.actorRole || "admin",
              action: data.action || "ACTION",
              module: data.module || "system",
              targetId: data.targetId,
              details: data.details || "",
              timestamp: data.createdAt?.toDate?.()?.toISOString() || data.timestamp || new Date().toISOString(),
            } as AuditLog;
          });
          callback(logs);
        },
        (err) => {
          console.warn("Audit logs subscription error:", err);
          callback([]);
        }
      );
    }
  } catch (err) {
    console.warn("Could not setup subscribeAuditLogs:", err);
  }
  callback([]);
  return () => {};
}
