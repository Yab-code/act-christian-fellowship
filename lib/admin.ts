import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";
import { AdminStatus, AdminUser, Department, UserRole } from "@/types/admin";
import { AdminPermissions } from "@/types/permissions";
import {
  ADMIN_DEFAULT_PERMISSIONS,
  SUPERADMIN_DEFAULT_PERMISSIONS,
} from "./permissions";
import { logAuditEvent } from "./audit";

const ADMINS_COLLECTION = "admins";
const DEPARTMENTS_COLLECTION = "departments";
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
    uid: "admin-marcus-001",
    email: "marcus.cs@actfellowship.campus.edu",
    displayName: "Marcus Wright",
    role: "admin",
    status: "active",
    title: "CompSci Fellowship Lead",
    departmentId: "comp-sci",
    departmentName: "Computer Science",
    isDepartmentScoped: true,
    permissions: {
      ...ADMIN_DEFAULT_PERMISSIONS,
      applications: { view: true, approve: true, reject: true, export: true },
      members: { view: true, create: true, edit: true, delete: false, export: true },
      events: { view: true, create: true, edit: true, delete: false, publish: true },
      announcements: { view: true, create: true, edit: true, delete: false, publish: true },
      bible_prayer: { view: true, create: true, edit: true, delete: false },
      gallery: { view: true, create: true, delete: false },
      contact_messages: { view: true, edit: true, delete: false },
      cms: { view: true, edit: true, publish: true },
    },
    allowedCmsSections: ["home_hero", "home_about", "home_gatherings", "home_verse", "about_story"],
    createdAt: "2026-01-10T10:00:00.000Z",
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    uid: "admin-sarah-002",
    email: "sarah.biz@actfellowship.campus.edu",
    displayName: "Sarah Jenkins",
    role: "admin",
    status: "active",
    title: "Business Fellowship Lead",
    departmentId: "business",
    departmentName: "Business & Economics",
    isDepartmentScoped: true,
    permissions: {
      ...ADMIN_DEFAULT_PERMISSIONS,
      applications: { view: true, approve: true, reject: true, export: false },
      members: { view: true, create: true, edit: true, delete: false, export: false },
      events: { view: true, create: true, edit: true, delete: false, publish: false },
      announcements: { view: true, create: true, edit: false, delete: false, publish: false },
      cms: { view: true, edit: true, publish: false },
    },
    allowedCmsSections: ["home_cta", "events_content"],
    createdAt: "2026-01-12T14:30:00.000Z",
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
  },
  {
    uid: "admin-inactive-003",
    email: "nathan.inactive@actfellowship.campus.edu",
    displayName: "Nathan Abera (Inactive)",
    role: "admin",
    status: "inactive",
    title: "Former Engineering Lead",
    departmentId: "engineering",
    departmentName: "Engineering",
    isDepartmentScoped: true,
    permissions: ADMIN_DEFAULT_PERMISSIONS,
    createdAt: "2025-11-05T09:00:00.000Z",
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
  },
];

// Helper to access cached local admin records
function getLocalAdmins(): AdminUser[] {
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

function saveLocalAdmins(admins: AdminUser[]) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LOCAL_ADMINS_KEY, JSON.stringify(admins));
    } catch {
      // ignore
    }
  }
}

function getLocalDepts(): Department[] {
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
 * Fetch all admins
 */
export async function fetchAdmins(): Promise<AdminUser[]> {
  try {
    if (typeof window !== "undefined" && db) {
      const snap = await getDocs(collection(db, ADMINS_COLLECTION));
      if (!snap.empty) {
        const firestoreAdmins = snap.docs.map((d) => ({
          ...d.data(),
          uid: d.id,
        })) as AdminUser[];

        saveLocalAdmins(firestoreAdmins);
        return firestoreAdmins;
      } else {
        // Seed root admin and default admins directly into Firestore
        const initial = getLocalAdmins();
        for (const adm of initial) {
          try {
            await setDoc(doc(db, ADMINS_COLLECTION, adm.uid), adm);
          } catch {
            // ignore individual seed error
          }
        }
        return initial;
      }
    }
  } catch (err) {
    console.warn("Firestore fetch admins fell back to local cache:", err);
  }
  return getLocalAdmins();
}

/**
 * Fetch single admin by UID
 */
export async function fetchAdminById(uid: string): Promise<AdminUser | null> {
  try {
    if (typeof window !== "undefined" && db) {
      const snap = await getDoc(doc(db, ADMINS_COLLECTION, uid));
      if (snap.exists()) {
        return { ...snap.data(), uid: snap.id } as AdminUser;
      }
    }
  } catch (err) {
    console.warn("Firestore fetchAdminById fallback:", err);
  }
  const admins = getLocalAdmins();
  return admins.find((a) => a.uid === uid) || null;
}

/**
 * Create a new Administrator.
 * CRITICAL RULE: Super Admin cannot create another Super Admin from normal admin creation form.
 * Role is strictly locked to "admin".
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
    createdBy: actor.email,
  };

  // 1. Try Firestore
  try {
    if (typeof window !== "undefined" && db) {
      await setDoc(doc(db, ADMINS_COLLECTION, newUid), newAdmin);
    }
  } catch (err) {
    console.warn("Firestore write for createAdmin deferred:", err);
  }

  // 2. Save locally
  const current = getLocalAdmins();
  const updated = [newAdmin, ...current];
  saveLocalAdmins(updated);

  // 3. Audit log
  await logAuditEvent({
    actorUid: actor.uid,
    actorEmail: actor.email,
    actorName: actor.name,
    actorRole: actor.role,
    action: "CREATE_ADMIN",
    module: "admins",
    targetId: newUid,
    details: `Provisioned admin account for ${newAdmin.displayName} (${newAdmin.email}) with ${newAdmin.departmentName} scope.`,
  });

  return newAdmin;
}

/**
 * Update an Administrator's metadata or status
 */
export async function updateAdmin(
  uid: string,
  updates: Partial<AdminUser>,
  actor: { uid: string; email: string; name: string; role: UserRole }
): Promise<AdminUser> {
  // Prevent altering root superadmin role
  if (uid === "superadmin-root-001" && updates.role && updates.role !== "superadmin") {
    throw new Error("The Root Super Administrator account role cannot be modified.");
  }

  // Prevent promoting to superadmin from normal updates
  if (updates.role === "superadmin" && actor.role !== "superadmin") {
    throw new Error("Only an authorized Root Administrator may grant Super Admin privilege.");
  }

  const currentList = getLocalAdmins();
  const targetIndex = currentList.findIndex((a) => a.uid === uid);
  if (targetIndex === -1) {
    throw new Error("Admin not found.");
  }

  const updatedAdmin: AdminUser = {
    ...currentList[targetIndex],
    ...updates,
  };

  // 1. Try Firestore
  try {
    if (typeof window !== "undefined" && db) {
      await updateDoc(doc(db, ADMINS_COLLECTION, uid), updates as Record<string, unknown>);
    }
  } catch (err) {
    console.warn("Firestore updateAdmin error:", err);
  }

  // 2. Save locally
  currentList[targetIndex] = updatedAdmin;
  saveLocalAdmins(currentList);

  // 3. Log
  await logAuditEvent({
    actorUid: actor.uid,
    actorEmail: actor.email,
    actorName: actor.name,
    actorRole: actor.role,
    action: "UPDATE_ADMIN",
    module: "admins",
    targetId: uid,
    details: `Updated admin profile for ${updatedAdmin.displayName} (${updatedAdmin.email}).`,
  });

  return updatedAdmin;
}

/**
 * Update an Admin's permissions matrix
 */
export async function updateAdminPermissions(
  uid: string,
  permissions: AdminPermissions,
  actor: { uid: string; email: string; name: string; role: UserRole },
  scopeUpdate?: {
    departmentId?: string;
    departmentName?: string;
    isDepartmentScoped?: boolean;
    allowedCmsSections?: string[];
  }
): Promise<void> {
  const currentList = getLocalAdmins();
  const target = currentList.find((a) => a.uid === uid);
  if (!target) throw new Error("Admin not found.");

  const updates: Partial<AdminUser> = {
    permissions,
    ...(scopeUpdate || {}),
  };

  await updateAdmin(uid, updates, actor);

  await logAuditEvent({
    actorUid: actor.uid,
    actorEmail: actor.email,
    actorName: actor.name,
    actorRole: actor.role,
    action: "UPDATE_PERMISSIONS",
    module: "permissions",
    targetId: uid,
    details: `Updated permissions matrix and scope for ${target.displayName} (${target.email}).`,
  });
}

/**
 * Toggle admin active/inactive status
 */
export async function toggleAdminStatus(
  uid: string,
  actor: { uid: string; email: string; name: string; role: UserRole }
): Promise<AdminStatus> {
  if (uid === "superadmin-root-001") {
    throw new Error("The Root Super Administrator account cannot be deactivated.");
  }

  const currentList = getLocalAdmins();
  const target = currentList.find((a) => a.uid === uid);
  if (!target) throw new Error("Admin not found.");

  const newStatus: AdminStatus = target.status === "active" ? "inactive" : "active";
  await updateAdmin(uid, { status: newStatus }, actor);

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
 * Fetch Departments
 */
export async function fetchDepartments(): Promise<Department[]> {
  try {
    if (typeof window !== "undefined" && db) {
      const snap = await getDocs(collection(db, DEPARTMENTS_COLLECTION));
      if (!snap.empty) {
        const firestoreDepts = snap.docs.map((d) => ({
          ...d.data(),
          id: d.id,
        })) as Department[];
        saveLocalDepts(firestoreDepts);
        return firestoreDepts;
      } else {
        const initial = getLocalDepts();
        for (const dept of initial) {
          try {
            await setDoc(doc(db, DEPARTMENTS_COLLECTION, dept.id), dept);
          } catch {
            // ignore seed error
          }
        }
        return initial;
      }
    }
  } catch (err) {
    console.warn("Firestore fetchDepartments error, using local:", err);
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
    if (typeof window !== "undefined" && db) {
      await setDoc(doc(db, DEPARTMENTS_COLLECTION, id), newDept);
    }
  } catch (err) {
    console.warn("Firestore createDepartment deferred:", err);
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
  try {
    if (typeof window !== "undefined" && db) {
      return onSnapshot(
        collection(db, ADMINS_COLLECTION),
        (snap) => {
          if (!snap.empty) {
            const list = snap.docs.map((d) => ({
              ...d.data(),
              uid: d.id,
            })) as AdminUser[];
            saveLocalAdmins(list);
            callback(list);
          } else {
            callback(getLocalAdmins());
          }
        },
        (err) => {
          console.warn("subscribeAdmins error:", err);
          callback(getLocalAdmins());
        }
      );
    }
  } catch (err) {
    console.warn("subscribeAdmins setup failed:", err);
  }
  callback(getLocalAdmins());
  return () => {};
}

/**
 * Real-time subscription to Departments
 */
export function subscribeDepartments(callback: (depts: Department[]) => void): () => void {
  try {
    if (typeof window !== "undefined" && db) {
      return onSnapshot(
        collection(db, DEPARTMENTS_COLLECTION),
        (snap) => {
          if (!snap.empty) {
            const list = snap.docs.map((d) => ({
              ...d.data(),
              id: d.id,
            })) as Department[];
            saveLocalDepts(list);
            callback(list);
          } else {
            callback(getLocalDepts());
          }
        },
        (err) => {
          console.warn("subscribeDepartments error:", err);
          callback(getLocalDepts());
        }
      );
    }
  } catch (err) {
    console.warn("subscribeDepartments setup failed:", err);
  }
  callback(getLocalDepts());
  return () => {};
}
