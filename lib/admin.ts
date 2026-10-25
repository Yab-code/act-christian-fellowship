import { supabase } from "./supabase";
import { AdminStatus, AdminUser, Department, UserRole } from "@/types/admin";
import { AdminPermissions } from "@/types/permissions";
import {
  ADMIN_DEFAULT_PERMISSIONS,
  SUPERADMIN_DEFAULT_PERMISSIONS,
} from "./permissions";
import { logAuditEvent } from "./audit";

const ADMINS_TABLE = "admins";
const DEPARTMENTS_TABLE = "departments";
const LOCAL_ADMINS_KEY = "act_admins_cache";
const LOCAL_DEPTS_KEY = "act_depts_cache";

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: "comp-sci",
    name: "Computer Science Fellowship",
    code: "CS",
    description: "Technology, engineering & computing student ministry chapter.",
    leadName: "Marcus Wright",
    leadEmail: "marcus.cs@actfellowship.campus.edu",
    memberCount: 142,
    activeAdminsCount: 1,
    createdAt: "2026-01-10T08:00:00.000Z",
    status: "active",
  },
  {
    id: "business",
    name: "Business & Economics Fellowship",
    code: "BIZ",
    description: "Finance, management, marketing, and leadership student chapter.",
    leadName: "Sarah Jenkins",
    leadEmail: "sarah.biz@actfellowship.campus.edu",
    memberCount: 98,
    activeAdminsCount: 1,
    createdAt: "2026-01-12T08:00:00.000Z",
    status: "active",
  },
  {
    id: "engineering",
    name: "Engineering Fellowship",
    code: "ENG",
    description: "Mechanical, electrical, and civil engineering ministries.",
    leadName: "David Kalu",
    leadEmail: "david.eng@actfellowship.campus.edu",
    memberCount: 174,
    activeAdminsCount: 1,
    createdAt: "2026-01-15T08:00:00.000Z",
    status: "active",
  },
  {
    id: "health",
    name: "School of Nursing & Medicine",
    code: "MED",
    description: "Healthcare students, hospital outreach, and clinical prayer teams.",
    leadName: "Dr. Ruth Bekele",
    leadEmail: "ruth.med@actfellowship.campus.edu",
    memberCount: 112,
    activeAdminsCount: 1,
    createdAt: "2026-02-01T08:00:00.000Z",
    status: "active",
  },
  {
    id: "arts",
    name: "Arts & Media Chapter",
    code: "ART",
    description: "Worship arts, music, graphic design, and video production ministry.",
    leadName: "Chloe Chen",
    leadEmail: "chloe.art@actfellowship.campus.edu",
    memberCount: 65,
    activeAdminsCount: 1,
    createdAt: "2026-02-05T08:00:00.000Z",
    status: "active",
  },
];

export const INITIAL_ADMINS: AdminUser[] = [
  {
    uid: "superadmin-root-001",
    email: "superadmin@actfellowship.campus.edu",
    displayName: "Rev. Dr. Emmanuel Vance",
    role: "superadmin",
    status: "active",
    title: "General Overseer & Faculty Sponsor",
    departmentId: "all",
    departmentName: "Campus-Wide / All Faculties",
    isDepartmentScoped: false,
    permissions: SUPERADMIN_DEFAULT_PERMISSIONS,
    createdAt: "2025-09-01T00:00:00.000Z",
    lastLoginAt: new Date().toISOString(),
  },
  {
    uid: "admin-cs-lead-002",
    email: "marcus.admin@actfellowship.campus.edu",
    displayName: "Elder Marcus Wright",
    role: "admin",
    status: "active",
    title: "CS Faculty Department Coordinator",
    departmentId: "comp-sci",
    departmentName: "Computer Science Fellowship",
    isDepartmentScoped: true,
    permissions: {
      ...ADMIN_DEFAULT_PERMISSIONS,
      events: { view: true, create: true, edit: true, delete: false, publish: true },
      announcements: { view: true, create: true, edit: true, delete: false, publish: true },
      applications: { view: true, create: false, edit: false, delete: false, approve: true, reject: false, export: true },
      members: { view: true, create: true, edit: true, delete: false, export: true },
      gallery: { view: true, create: true, edit: true, delete: false },
    },
    allowedCmsSections: ["home_gatherings", "home_verse", "events_content"],
    createdAt: "2026-01-10T10:00:00.000Z",
    lastLoginAt: new Date().toISOString(),
  },
  {
    uid: "admin-biz-lead-003",
    email: "sarah.admin@actfellowship.campus.edu",
    displayName: "Minister Sarah Jenkins",
    role: "admin",
    status: "active",
    title: "Business Chapter Coordinator",
    departmentId: "business",
    departmentName: "Business & Economics Fellowship",
    isDepartmentScoped: true,
    permissions: {
      ...ADMIN_DEFAULT_PERMISSIONS,
      applications: { view: true, create: false, edit: false, delete: false, approve: true, reject: true, export: true },
      members: { view: true, create: true, edit: true, delete: false, export: true },
      events: { view: true, create: true, edit: true, delete: false, publish: true },
    },
    allowedCmsSections: ["home_about", "about_pillars"],
    createdAt: "2026-01-12T10:00:00.000Z",
    lastLoginAt: new Date().toISOString(),
  },
  {
    uid: "admin-chaplain-004",
    email: "pastor.john@actfellowship.campus.edu",
    displayName: "Pastor John Mark",
    role: "admin",
    status: "active",
    title: "Campus Chaplain & Pastoral Counselor",
    departmentId: "all",
    departmentName: "Campus-Wide Ministry",
    isDepartmentScoped: false,
    permissions: {
      ...ADMIN_DEFAULT_PERMISSIONS,
      bible_prayer: { view: true, create: true, edit: true, delete: true, publish: true },
      events: { view: true, create: true, edit: true, delete: true, publish: true },
      contact_messages: { view: true, edit: true },
    },
    allowedCmsSections: ["home_verse", "bible_prayer_content"],
    createdAt: "2026-01-05T09:00:00.000Z",
    lastLoginAt: new Date().toISOString(),
  },
  {
    uid: "admin-inactive-demo-005",
    email: "deactivated.admin@actfellowship.campus.edu",
    displayName: "Former Staff Admin (Suspended)",
    role: "admin",
    status: "inactive",
    title: "Past Coordinator",
    departmentId: "arts",
    departmentName: "Arts & Media Chapter",
    isDepartmentScoped: true,
    permissions: ADMIN_DEFAULT_PERMISSIONS,
    createdAt: "2025-10-01T00:00:00.000Z",
    lastLoginAt: "2025-12-15T00:00:00.000Z",
  },
];

export function getLocalAdmins(): AdminUser[] {
  if (typeof window === "undefined") return INITIAL_ADMINS;
  try {
    const raw = localStorage.getItem(LOCAL_ADMINS_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_ADMINS_KEY, JSON.stringify(INITIAL_ADMINS));
      return INITIAL_ADMINS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ADMINS;
  }
}

export function saveLocalAdmins(admins: AdminUser[]) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LOCAL_ADMINS_KEY, JSON.stringify(admins));
    } catch {
      // ignore
    }
  }
}

export function getLocalDepts(): Department[] {
  if (typeof window === "undefined") return INITIAL_DEPARTMENTS;
  try {
    const raw = localStorage.getItem(LOCAL_DEPTS_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_DEPTS_KEY, JSON.stringify(INITIAL_DEPARTMENTS));
      return INITIAL_DEPARTMENTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_DEPARTMENTS;
  }
}

function saveLocalDepts(depts: Department[]) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LOCAL_DEPTS_KEY, JSON.stringify(depts));
    } catch {
      // ignore
    }
  }
}

/**
 * Fetch all admins from Supabase
 */
export async function fetchAdmins(): Promise<AdminUser[]> {
  try {
    if (typeof window !== "undefined" && supabase) {
      const { data, error } = await supabase.from(ADMINS_TABLE).select("*");
      if (!error && data && data.length > 0) {
        const admins = data as AdminUser[];
        saveLocalAdmins(admins);
        return admins;
      }
    }
  } catch (err) {
    console.warn("Supabase fetch admins fell back to local cache:", err);
  }
  return getLocalAdmins();
}

/**
 * Fetch single admin by UID
 */
export async function fetchAdminById(uid: string): Promise<AdminUser | null> {
  try {
    if (typeof window !== "undefined" && supabase) {
      const { data, error } = await supabase
        .from(ADMINS_TABLE)
        .select("*")
        .eq("uid", uid)
        .single();

      if (!error && data) {
        return data as AdminUser;
      }
    }
  } catch (err) {
    console.warn("Supabase fetchAdminById fallback:", err);
  }
  const admins = getLocalAdmins();
  return admins.find((a) => a.uid === uid) || null;
}

/**
 * Create a new Administrator.
 */
export async function createAdmin(
  data: {
    displayName: string;
    email: string;
    departmentId?: string;
    departmentName?: string;
    isDepartmentScoped?: boolean;
    title?: string;
    phone?: string;
    permissions?: AdminPermissions;
    allowedCmsSections?: string[];
  },
  actor: { uid: string; email: string; name: string; role: UserRole }
): Promise<AdminUser> {
  const newUid = `admin-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;

  const newAdmin: AdminUser = {
    uid: newUid,
    email: data.email.trim().toLowerCase(),
    displayName: data.displayName.trim(),
    role: "admin", // STRICT: normal form only creates standard admins
    status: "active",
    departmentId: data.departmentId || "all",
    departmentName: data.departmentName || "All Departments",
    isDepartmentScoped: Boolean(data.isDepartmentScoped),
    title: data.title || "Fellowship Admin",
    phone: data.phone || "",
    permissions: data.permissions || ADMIN_DEFAULT_PERMISSIONS,
    allowedCmsSections: data.allowedCmsSections,
    createdAt: new Date().toISOString(),
  };

  try {
    if (typeof window !== "undefined" && supabase) {
      await supabase.from(ADMINS_TABLE).upsert(newAdmin);
    }
  } catch (err) {
    console.warn("Supabase createAdmin write deferred:", err);
  }

  const current = getLocalAdmins();
  const updated = [...current, newAdmin];
  saveLocalAdmins(updated);

  await logAuditEvent({
    actorUid: actor.uid,
    actorEmail: actor.email,
    actorName: actor.name,
    actorRole: actor.role,
    action: "CREATE_ADMIN",
    module: "admins",
    targetId: newUid,
    details: `Created new Administrator: ${newAdmin.displayName} (${newAdmin.email}).`,
    metadata: {
      role: "admin",
      department: newAdmin.departmentName,
    },
  });

  return newAdmin;
}

/**
 * Update an Administrator's details
 */
export async function updateAdmin(
  uid: string,
  updates: Partial<AdminUser>,
  actor: { uid: string; email: string; name: string; role: UserRole }
): Promise<AdminUser> {
  const current = getLocalAdmins();
  const target = current.find((a) => a.uid === uid);
  if (!target) throw new Error("Administrator not found");

  const sanitized: Partial<AdminUser> = { ...updates };
  if (target.role !== "superadmin") {
    delete sanitized.role;
  }

  const updatedAdmin: AdminUser = {
    ...target,
    ...sanitized,
  };

  try {
    if (typeof window !== "undefined" && supabase) {
      await supabase.from(ADMINS_TABLE).update(updatedAdmin).eq("uid", uid);
    }
  } catch (err) {
    console.warn("Supabase updateAdmin write deferred:", err);
  }

  const list = current.map((a) => (a.uid === uid ? updatedAdmin : a));
  saveLocalAdmins(list);

  await logAuditEvent({
    actorUid: actor.uid,
    actorEmail: actor.email,
    actorName: actor.name,
    actorRole: actor.role,
    action: "UPDATE_ADMIN",
    module: "admins",
    targetId: uid,
    details: `Updated administrative profile for ${updatedAdmin.displayName}.`,
  });

  return updatedAdmin;
}

/**
 * Update Administrator Permissions
 */
export async function updateAdminPermissions(
  uid: string,
  permissions: AdminPermissions,
  actorOrAllowedSections:
    | { uid: string; email: string; name: string; role: UserRole }
    | string[]
    | undefined,
  actorOrExtra?:
    | { uid: string; email: string; name: string; role: UserRole }
    | {
        departmentId?: string;
        departmentName?: string;
        isDepartmentScoped?: boolean;
        allowedCmsSections?: string[];
      }
): Promise<void> {
  const current = getLocalAdmins();
  const target = current.find((a) => a.uid === uid);
  if (!target) throw new Error("Administrator not found");

  const isActorFirst =
    actorOrAllowedSections &&
    typeof actorOrAllowedSections === "object" &&
    "uid" in actorOrAllowedSections;

  const actor = (isActorFirst
    ? actorOrAllowedSections
    : actorOrExtra) as { uid: string; email: string; name: string; role: UserRole } | undefined;

  const extra = isActorFirst
    ? (actorOrExtra as {
        departmentId?: string;
        departmentName?: string;
        isDepartmentScoped?: boolean;
        allowedCmsSections?: string[];
      })
    : undefined;

  const allowedCmsSections = isActorFirst
    ? extra?.allowedCmsSections
    : (actorOrAllowedSections as string[] | undefined);

  const updatedAdmin: AdminUser = {
    ...target,
    permissions,
    ...(allowedCmsSections !== undefined ? { allowedCmsSections } : {}),
    ...(extra?.departmentId !== undefined ? { departmentId: extra.departmentId } : {}),
    ...(extra?.departmentName !== undefined ? { departmentName: extra.departmentName } : {}),
    ...(extra?.isDepartmentScoped !== undefined ? { isDepartmentScoped: extra.isDepartmentScoped } : {}),
  };

  try {
    if (typeof window !== "undefined" && supabase) {
      await supabase
        .from(ADMINS_TABLE)
        .update({
          permissions,
          ...(allowedCmsSections !== undefined ? { allowedCmsSections } : {}),
          ...(extra?.departmentId !== undefined ? { departmentId: extra.departmentId } : {}),
        })
        .eq("uid", uid);
    }
  } catch (err) {
    console.warn("Supabase update permissions deferred:", err);
  }

  const list = current.map((a) => (a.uid === uid ? updatedAdmin : a));
  saveLocalAdmins(list);

  if (actor) {
    await logAuditEvent({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorName: actor.name,
      actorRole: actor.role,
      action: "UPDATE_PERMISSIONS",
      module: "permissions",
      targetId: uid,
      details: `Updated security clearance matrix for ${target.displayName}.`,
    });
  }
}

/**
 * Assign / Change Administrator Department
 */
export async function updateAdminDepartment(
  uid: string,
  departmentId: string,
  departmentName: string,
  isDepartmentScoped: boolean,
  actor: { uid: string; email: string; name: string; role: UserRole }
): Promise<void> {
  const current = getLocalAdmins();
  const target = current.find((a) => a.uid === uid);
  if (!target) throw new Error("Administrator not found");

  const updatedAdmin: AdminUser = {
    ...target,
    departmentId,
    departmentName,
    isDepartmentScoped,
  };

  try {
    if (typeof window !== "undefined" && supabase) {
      await supabase
        .from(ADMINS_TABLE)
        .update({ departmentId, departmentName, isDepartmentScoped })
        .eq("uid", uid);
    }
  } catch (err) {
    console.warn("Supabase updateAdminDepartment deferred:", err);
  }

  const list = current.map((a) => (a.uid === uid ? updatedAdmin : a));
  saveLocalAdmins(list);

  await logAuditEvent({
    actorUid: actor.uid,
    actorEmail: actor.email,
    actorName: actor.name,
    actorRole: actor.role,
    action: "ASSIGN_DEPARTMENT",
    module: "departments",
    targetId: uid,
    details: `Assigned ${target.displayName} to department ${departmentName}. Scope: ${
      isDepartmentScoped ? "Department Only" : "All"
    }.`,
  });
}

/**
 * Toggle Administrator Status (active <-> inactive)
 */
export async function toggleAdminStatus(
  uid: string,
  actor: { uid: string; email: string; name: string; role: UserRole }
): Promise<AdminStatus> {
  const current = getLocalAdmins();
  const target = current.find((a) => a.uid === uid);
  if (!target) throw new Error("Administrator not found");

  if (target.role === "superadmin") {
    throw new Error("Security Guard: The Super Admin root account cannot be deactivated.");
  }

  const newStatus: AdminStatus = target.status === "active" ? "inactive" : "active";
  const updatedAdmin: AdminUser = {
    ...target,
    status: newStatus,
  };

  try {
    if (typeof window !== "undefined" && supabase) {
      await supabase
        .from(ADMINS_TABLE)
        .update({ status: newStatus })
        .eq("uid", uid);
    }
  } catch (err) {
    console.warn("Supabase toggleAdminStatus deferred:", err);
  }

  const list = current.map((a) => (a.uid === uid ? updatedAdmin : a));
  saveLocalAdmins(list);

  await logAuditEvent({
    actorUid: actor.uid,
    actorEmail: actor.email,
    actorName: actor.name,
    actorRole: actor.role,
    action: newStatus === "active" ? "ACTIVATE_ADMIN" : "DEACTIVATE_ADMIN",
    module: "admins",
    targetId: uid,
    details: `${newStatus === "active" ? "Activated" : "Suspended"} administrator account for ${target.displayName}.`,
  });

  return newStatus;
}

/**
 * Fetch Departments from Supabase
 */
export async function fetchDepartments(): Promise<Department[]> {
  try {
    if (typeof window !== "undefined" && supabase) {
      const { data, error } = await supabase.from(DEPARTMENTS_TABLE).select("*");
      if (!error && data && data.length > 0) {
        const depts = data as Department[];
        saveLocalDepts(depts);
        return depts;
      }
    }
  } catch (err) {
    console.warn("Supabase fetchDepartments error, using local:", err);
  }
  return getLocalDepts();
}

/**
 * Create a new Department
 */
export async function createDepartment(
  data: {
    name: string;
    code: string;
    description: string;
    leadName?: string;
    leadEmail?: string;
  },
  actor: { uid: string; email: string; name: string; role: UserRole }
): Promise<Department> {
  const id = data.code.toLowerCase().replace(/[^a-z0-9]/g, "-");
  const newDept: Department = {
    id,
    name: data.name.trim(),
    code: data.code.trim().toUpperCase(),
    description: data.description.trim(),
    leadName: data.leadName || "TBD",
    leadEmail: data.leadEmail || "",
    memberCount: 0,
    activeAdminsCount: 0,
    createdAt: new Date().toISOString(),
    status: "active",
  };

  try {
    if (typeof window !== "undefined" && supabase) {
      await supabase.from(DEPARTMENTS_TABLE).upsert(newDept);
    }
  } catch (err) {
    console.warn("Supabase createDepartment deferred:", err);
  }

  const current = getLocalDepts();
  const updated = [...current, newDept];
  saveLocalDepts(updated);

  await logAuditEvent({
    actorUid: actor.uid,
    actorEmail: actor.email,
    actorName: actor.name,
    actorRole: actor.role,
    action: "CREATE_DEPARTMENT",
    module: "departments",
    targetId: id,
    details: `Created new department: ${newDept.name} (${newDept.code}).`,
  });

  return newDept;
}

/**
 * Real-time subscription to Admins
 */
export function subscribeAdmins(callback: (admins: AdminUser[]) => void): () => void {
  fetchAdmins().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-admins")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: ADMINS_TABLE },
      async () => {
        const refreshed = await fetchAdmins();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

/**
 * Real-time subscription to Departments
 */
export function subscribeDepartments(callback: (depts: Department[]) => void): () => void {
  fetchDepartments().then((items) => callback(items));

  const channel = supabase
    .channel("realtime-departments")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: DEPARTMENTS_TABLE },
      async () => {
        const refreshed = await fetchDepartments();
        callback(refreshed);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
