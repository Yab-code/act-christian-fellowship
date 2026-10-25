import { supabase } from "./supabase";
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

const CMS_TABLE = "cms";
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
 * Retrieve a single CMS section record (merges Supabase with default)
 */
export async function getCMSSection<T = unknown>(
  sectionId: CMSSectionId
): Promise<CMSSectionRecord<T>> {
  const fallback = DEFAULT_CMS_RECORDS[sectionId] as CMSSectionRecord<T>;
  const cached = getCachedCMSSection<T>(sectionId);

  try {
    const { data: rowData, error } = await supabase
      .from(CMS_TABLE)
      .select("*")
      .eq("id", sectionId)
      .maybeSingle();

    if (!error && rowData) {
      const record: CMSSectionRecord<T> = {
        id: sectionId,
        pageGroup: rowData.pageGroup || fallback.pageGroup,
        titleEn: rowData.titleEn || fallback.titleEn,
        titleAm: rowData.titleAm || fallback.titleAm,
        data: {
          ...(fallback.data as Record<string, unknown>),
          ...(rowData.data as Record<string, unknown>),
        } as T,
        updatedAt: rowData.updatedAt || fallback.updatedAt,
        updatedBy: rowData.updatedBy || fallback.updatedBy,
      };

      setCachedCMSSection(sectionId, record);
      return record;
    }
  } catch (err) {
    console.warn(`Supabase read for CMS section "${sectionId}" deferred:`, err);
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

  // Then fetch from Supabase
  try {
    const { data, error } = await supabase.from(CMS_TABLE).select("*");

    if (!error && data) {
      data.forEach((row: any) => {
        const id = row.id as CMSSectionId;
        if (DEFAULT_CMS_RECORDS[id]) {
          const fallback = DEFAULT_CMS_RECORDS[id];
          const mergedRecord: CMSSectionRecord = {
            id,
            pageGroup: row.pageGroup || fallback.pageGroup,
            titleEn: row.titleEn || fallback.titleEn,
            titleAm: row.titleAm || fallback.titleAm,
            data: {
              ...(fallback.data as Record<string, unknown>),
              ...(row.data as Record<string, unknown>),
            },
            updatedAt: row.updatedAt || fallback.updatedAt,
            updatedBy: row.updatedBy || fallback.updatedBy,
          };
          results[id] = mergedRecord;
          setCachedCMSSection(id, mergedRecord);
        }
      });
    }
  } catch (err) {
    console.warn("Supabase fetch for all CMS sections deferred:", err);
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

  // 1. Try Supabase write
  try {
    const { error } = await supabase.from(CMS_TABLE).upsert({
      id: sectionId,
      pageGroup: updatedRecord.pageGroup,
      titleEn: updatedRecord.titleEn,
      titleAm: updatedRecord.titleAm,
      data: updatedRecord.data,
      updatedAt: updatedRecord.updatedAt,
      updatedBy: updatedRecord.updatedBy,
    }, { onConflict: "id" });

    if (error) {
      throw error;
    }
  } catch (err: unknown) {
    console.warn(`Supabase save for CMS section "${sectionId}" deferred:`, err);
    setCachedCMSSection(sectionId, updatedRecord as CMSSectionRecord);
    throw new Error(
      `Saved to local browser, but could not sync to Supabase (${(err as Error).message || "Permission Denied"}). ` +
      `Please ensure your Supabase database tables and RLS policies are applied.`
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

  // Initial load
  getCMSSection<T>(sectionId).then(callback);

  try {
    const channel = supabase
      .channel(`realtime-cms-${sectionId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: CMS_TABLE,
          filter: `id=eq.${sectionId}`,
        },
        (payload) => {
          if (payload.new) {
            const rowData: any = payload.new;
            const record: CMSSectionRecord<T> = {
              id: sectionId,
              pageGroup: rowData.pageGroup || fallback.pageGroup,
              titleEn: rowData.titleEn || fallback.titleEn,
              titleAm: rowData.titleAm || fallback.titleAm,
              data: {
                ...(fallback.data as Record<string, unknown>),
                ...(rowData.data as Record<string, unknown>),
              } as T,
              updatedAt: rowData.updatedAt || fallback.updatedAt,
              updatedBy: rowData.updatedBy || fallback.updatedBy,
            };
            setCachedCMSSection(sectionId, record);
            callback(record);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  } catch (err) {
    console.warn(`Failed to initialize Supabase CMS subscription for ${sectionId}:`, err);
    callback(getCachedCMSSection<T>(sectionId) || fallback);
    return () => {};
  }
}
