import {
  doc,
  getDoc,
  getDocs,
  setDoc,
  collection,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";
import { AdminUser } from "@/types/admin";
import {
  CMSSectionId,
  CMSSectionMeta,
  CMSSectionRecord,
} from "@/types/cms";
import {
  CMS_SECTION_METAS,
  DEFAULT_CMS_RECORDS,
} from "./cmsDefaults";
import { logAuditEvent } from "./audit";
import { canAccessModule } from "./permissions";

const CMS_COLLECTION = "cms";
const LOCAL_CMS_PREFIX = "act_cms_section_";

/**
 * Check if a user has permission to manage a specific CMS section
 */
export function canAdminManageCMSSection(
  adminUser: AdminUser | null,
  sectionId: CMSSectionId
): boolean {
  if (!adminUser || adminUser.status !== "active") return false;

  // Superadmin has absolute control over every section
  if (adminUser.role === "superadmin") return true;

  // Standard Admin must have module clearance for CMS
  if (!canAccessModule(adminUser, "cms")) return false;

  // Check if admin has allowed sections array configured
  if (Array.isArray(adminUser.allowedCmsSections)) {
    return (
      adminUser.allowedCmsSections.includes("*") ||
      adminUser.allowedCmsSections.includes(sectionId)
    );
  }

  // If no granular array is configured yet, allow all public sections if they have edit action
  const hasEdit = Boolean(adminUser.permissions?.cms?.edit);
  return hasEdit;
}

/**
 * Filter all CMS section metadata down to what the given admin can manage
 */
export function getAllowedCMSSectionsForAdmin(
  adminUser: AdminUser | null
): CMSSectionMeta[] {
  if (!adminUser) return [];
  if (adminUser.role === "superadmin") return CMS_SECTION_METAS;
  return CMS_SECTION_METAS.filter((meta) =>
    canAdminManageCMSSection(adminUser, meta.id)
  );
}

/**
 * Helper to get cached section from localStorage
 */
function getCachedCMSSection<T = unknown>(sectionId: CMSSectionId): CMSSectionRecord<T> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(`${LOCAL_CMS_PREFIX}${sectionId}`);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Ignore cache parsing error
  }
  return null;
}

/**
 * Helper to cache section locally
 */
function setCachedCMSSection(sectionId: CMSSectionId, record: CMSSectionRecord): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(`${LOCAL_CMS_PREFIX}${sectionId}`, JSON.stringify(record));
  } catch {
    // Ignore cache writing error
  }
}

/**
 * Retrieve a single CMS section record (merges Firestore with default)
 */
export async function getCMSSection<T = unknown>(
  sectionId: CMSSectionId
): Promise<CMSSectionRecord<T>> {
  const fallback = DEFAULT_CMS_RECORDS[sectionId] as CMSSectionRecord<T>;
  const cached = getCachedCMSSection<T>(sectionId);

  try {
    if (db) {
      const docRef = doc(db, CMS_COLLECTION, sectionId);
      const snapshot = await getDoc(docRef);

      if (snapshot.exists()) {
        const firestoreData = snapshot.data();
        const record: CMSSectionRecord<T> = {
          id: sectionId,
          pageGroup: firestoreData.pageGroup || fallback.pageGroup,
          titleEn: firestoreData.titleEn || fallback.titleEn,
          titleAm: firestoreData.titleAm || fallback.titleAm,
          data: {
            ...(fallback.data as Record<string, unknown>),
            ...(firestoreData.data as Record<string, unknown>),
          } as T,
          updatedAt: firestoreData.updatedAt || fallback.updatedAt,
          updatedBy: firestoreData.updatedBy || fallback.updatedBy,
        };

        setCachedCMSSection(sectionId, record);
        return record;
      }
    }
  } catch (err) {
    console.warn(`Firestore read for CMS section "${sectionId}" deferred:`, err);
  }

  if (cached) return cached;
  return fallback;
}

/**
 * Retrieve all CMS section records mapped by section ID
 */
export async function getAllCMSSections(): Promise<Record<CMSSectionId, CMSSectionRecord>> {
  const results: Record<string, CMSSectionRecord> = { ...DEFAULT_CMS_RECORDS };

  // First apply cached
  for (const meta of CMS_SECTION_METAS) {
    const cached = getCachedCMSSection(meta.id);
    if (cached) {
      results[meta.id] = cached;
    }
  }

  // Then fetch from Firestore
  try {
    if (db) {
      const colRef = collection(db, CMS_COLLECTION);
      const snapshots = await getDocs(colRef);

      snapshots.forEach((docSnap) => {
        const id = docSnap.id as CMSSectionId;
        if (DEFAULT_CMS_RECORDS[id]) {
          const fallback = DEFAULT_CMS_RECORDS[id];
          const data = docSnap.data();
          const mergedRecord: CMSSectionRecord = {
            id,
            pageGroup: data.pageGroup || fallback.pageGroup,
            titleEn: data.titleEn || fallback.titleEn,
            titleAm: data.titleAm || fallback.titleAm,
            data: {
              ...(fallback.data as Record<string, unknown>),
              ...(data.data as Record<string, unknown>),
            },
            updatedAt: data.updatedAt || fallback.updatedAt,
            updatedBy: data.updatedBy || fallback.updatedBy,
          };
          results[id] = mergedRecord;
          setCachedCMSSection(id, mergedRecord);
        }
      });
    }
  } catch (err) {
    console.warn("Firestore fetch for all CMS sections deferred:", err);
  }

  return results as Record<CMSSectionId, CMSSectionRecord>;
}

/**
 * Save and publish an update to a CMS section
 */
export async function saveCMSSection<T = unknown>(
  sectionId: CMSSectionId,
  data: T,
  actor: {
    uid: string;
    email: string;
    name: string;
    role: "superadmin" | "admin";
    allowedCmsSections?: string[];
    permissions?: AdminUser["permissions"];
    status?: AdminUser["status"];
  }
): Promise<CMSSectionRecord<T>> {
  // Permission verification
  const isSuperAdmin = actor.role === "superadmin";
  const dummyAdminUser: AdminUser = {
    uid: actor.uid,
    email: actor.email,
    displayName: actor.name,
    role: actor.role,
    status: actor.status || "active",
    permissions: actor.permissions || {},
    allowedCmsSections: actor.allowedCmsSections,
    createdAt: "",
  };

  if (!isSuperAdmin && !canAdminManageCMSSection(dummyAdminUser, sectionId)) {
    throw new Error(
      `Permission Denied: You are not authorized to publish changes to the "${sectionId}" section.`
    );
  }

  const meta = CMS_SECTION_METAS.find((m) => m.id === sectionId);
  const fallback = DEFAULT_CMS_RECORDS[sectionId];

  const updatedRecord: CMSSectionRecord<T> = {
    id: sectionId,
    pageGroup: meta?.pageGroup || fallback.pageGroup,
    titleEn: meta?.titleEn || fallback.titleEn,
    titleAm: meta?.titleAm || fallback.titleAm,
    data,
    updatedAt: new Date().toISOString(),
    updatedBy: {
      uid: actor.uid,
      name: actor.name,
      email: actor.email,
    },
  };

  // 1. Try Firestore write
  try {
    if (db) {
      const docRef = doc(db, CMS_COLLECTION, sectionId);
      await setDoc(docRef, updatedRecord);
    }
  } catch (err: unknown) {
    console.warn(`Firestore save for CMS section "${sectionId}" deferred:`, err);
    setCachedCMSSection(sectionId, updatedRecord as CMSSectionRecord);
    throw new Error(
      `Saved to local browser, but could not sync to Cloud Firestore (${(err as Error).message || "Permission Denied"}). ` +
      `To make photos visible on your live deployed website, please publish your Firestore Rules in the Firebase Console.`
    );
  }

  // 2. Cache locally
  setCachedCMSSection(sectionId, updatedRecord as CMSSectionRecord);

  // 3. Log Audit event
  await logAuditEvent({
    actorUid: actor.uid,
    actorEmail: actor.email,
    actorName: actor.name,
    actorRole: actor.role,
    action: "UPDATE_CMS_CONTENT",
    module: "cms",
    targetId: sectionId,
    details: `Updated and published CMS section "${meta?.titleEn || sectionId}" for public site.`,
    metadata: {
      sectionId,
      pageGroup: meta?.pageGroup,
    },
  });

  return updatedRecord;
}

/**
 * Real-time subscription to a CMS section
 */
export function subscribeToCMSSection<T = unknown>(
  sectionId: CMSSectionId,
  callback: (record: CMSSectionRecord<T>) => void
): () => void {
  const fallback = DEFAULT_CMS_RECORDS[sectionId] as CMSSectionRecord<T>;

  if (!db) {
    callback(fallback);
    return () => {};
  }

  try {
    const docRef = doc(db, CMS_COLLECTION, sectionId);
    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const firestoreData = snapshot.data();
          const record: CMSSectionRecord<T> = {
            id: sectionId,
            pageGroup: firestoreData.pageGroup || fallback.pageGroup,
            titleEn: firestoreData.titleEn || fallback.titleEn,
            titleAm: firestoreData.titleAm || fallback.titleAm,
            data: {
              ...(fallback.data as Record<string, unknown>),
              ...(firestoreData.data as Record<string, unknown>),
            } as T,
            updatedAt: firestoreData.updatedAt || fallback.updatedAt,
            updatedBy: firestoreData.updatedBy || fallback.updatedBy,
          };
          setCachedCMSSection(sectionId, record);
          callback(record);
        } else {
          callback(fallback);
        }
      },
      (error) => {
        console.warn(`Realtime CMS listener for ${sectionId} encountered error:`, error);
        callback(getCachedCMSSection<T>(sectionId) || fallback);
      }
    );

    return unsubscribe;
  } catch (err) {
    console.warn(`Failed to initialize CMS subscription for ${sectionId}:`, err);
    callback(getCachedCMSSection<T>(sectionId) || fallback);
    return () => {};
  }
}
