import {
  AdminPermissions,
  ModuleActionMap,
  ModuleDefinition,
  PermissionAction,
  PermissionModule,
} from "@/types/permissions";
import { AdminUser } from "@/types/admin";

export const ALL_MODULES: PermissionModule[] = [
  "applications",
  "members",
  "departments",
  "events",
  "announcements",
  "bible_prayer",
  "gallery",
  "contact_messages",
  "cms",
  "admins",
  "permissions",
  "audit_logs",
  "settings",
];

export const ALL_ACTIONS: PermissionAction[] = [
  "view",
  "create",
  "edit",
  "delete",
  "publish",
  "approve",
  "reject",
  "export",
];

export const MODULE_DEFINITIONS: ModuleDefinition[] = [
  {
    id: "applications",
    labelEn: "Applications & Admissions",
    labelAm: "የአባላት ማመልከቻዎች",
    descriptionEn: "Review, approve, or reject student intake applications.",
    descriptionAm: "የተማሪዎችን የህብረት አባልነት ማመልከቻዎች ይገምግሙ እና ያጽድቁ።",
    iconName: "MdAssignmentInd",
    availableActions: ["view", "approve", "reject", "export"],
    category: "directory",
  },
  {
    id: "members",
    labelEn: "Members Directory",
    labelAm: "የአባላት ማውጫ",
    descriptionEn: "Search, manage profiles, and track fellowship members.",
    descriptionAm: "የህብረቱን አባላት ዝርዝር እና መረጃዎችን ያስተዳድሩ።",
    iconName: "MdGroups",
    availableActions: ["view", "create", "edit", "delete", "export"],
    category: "directory",
  },
  {
    id: "departments",
    labelEn: "Departments & Faculties",
    labelAm: "ክፍሎች እና ፋኩልቲዎች",
    descriptionEn: "Organize campus departments and collegiate fellowships.",
    descriptionAm: "የግቢውን ክፍሎች እና የትምህርት ዘርፎች ህብረቶችን ያደራጁ።",
    iconName: "MdApartment",
    availableActions: ["view", "create", "edit", "delete"],
    category: "governance",
  },
  {
    id: "events",
    labelEn: "Events Calendar",
    labelAm: "የመርሐግብራት ካሌንደር",
    descriptionEn: "Schedule and publish fellowship gatherings and conferences.",
    descriptionAm: "የህብረት ጉባኤዎችን እና ልዩ ፕሮግራሞችን ያቅዱ እና ያሳትሙ።",
    iconName: "MdCalendarMonth",
    availableActions: ["view", "create", "edit", "delete", "publish"],
    category: "ministry",
  },
  {
    id: "announcements",
    labelEn: "Announcements & Bulletins",
    labelAm: "ማስታወቂያዎች",
    descriptionEn: "Publish campus announcements, prayer chains, and alerts.",
    descriptionAm: "አስፈላጊ ማስታወቂያዎችን እና የጸሎት ጥሪዎችን ያሰራጩ።",
    iconName: "MdCampaign",
    availableActions: ["view", "create", "edit", "delete", "publish"],
    category: "ministry",
  },
  {
    id: "bible_prayer",
    labelEn: "Bible & Prayer Resources",
    labelAm: "መጽሐፍ ቅዱስ እና ጸሎት",
    descriptionEn: "Curate scriptures, devotionals, and manage prayer requests.",
    descriptionAm: "ዕለታዊ ጥቅሶችን፣ ጥናቶችን እና የጸሎት ጥያቄዎችን ያስተዳድሩ።",
    iconName: "MdMenuBook",
    availableActions: ["view", "create", "edit", "delete"],
    category: "ministry",
  },
  {
    id: "gallery",
    labelEn: "Media Gallery",
    labelAm: "የሚዲያ ጋለሪ",
    descriptionEn: "Upload and manage photos from campus events and retreats.",
    descriptionAm: "የፕሮግራሞች እና ጉባኤዎች ፎቶዎችን ይስቀሉ እና ያስተዳድሩ።",
    iconName: "MdPhotoLibrary",
    availableActions: ["view", "create", "delete"],
    category: "ministry",
  },
  {
    id: "contact_messages",
    labelEn: "Contact Messages & Inquiries",
    labelAm: "የመረጃ መልዕክቶች",
    descriptionEn: "Receive and reply to questions submitted through contact forms.",
    descriptionAm: "በድረ-ገጹ በኩል የሚላኩ ጥያቄዎችን እና መልዕክቶችን ይመልከቱ።",
    iconName: "MdMail",
    availableActions: ["view", "edit", "delete"],
    category: "ministry",
  },
  {
    id: "cms",
    labelEn: "Website CMS Content",
    labelAm: "የድረ-ገጽ ይዘት አስተዳደር",
    descriptionEn: "Update homepage hero, about section, and public texts.",
    descriptionAm: "የዋናው ገጽ ይዘቶችን፣ መግለጫዎችን እና ጽሑፎችን ያዘምኑ።",
    iconName: "MdWeb",
    availableActions: ["view", "edit", "publish"],
    category: "system",
  },
  {
    id: "admins",
    labelEn: "Administrator Management",
    labelAm: "የአስተዳዳሪዎች አስተዳደር",
    descriptionEn: "Provision, activate, or revoke department administrator accounts.",
    descriptionAm: "የአስተዳዳሪዎችን አካውንት ይፍጠሩ፣ ያንቁ ወይም ይሰርዙ።",
    iconName: "MdAdminPanelSettings",
    availableActions: ["view", "create", "edit", "delete"],
    superAdminOnly: true,
    category: "governance",
  },
  {
    id: "permissions",
    labelEn: "Permissions & Access Matrix",
    labelAm: "የፈቃዶች ሰንጠረዥ",
    descriptionEn: "Configure granular permissions and department scoping for admins.",
    descriptionAm: "ለእያንዳንዱ አስተዳዳሪ ዝርዝር የስራ ፈቃዶችን ይወስኑ።",
    iconName: "MdLockPerson",
    availableActions: ["view", "edit"],
    superAdminOnly: true,
    category: "governance",
  },
  {
    id: "audit_logs",
    labelEn: "Security & Audit Logs",
    labelAm: "የደህንነት እና ክትትል መዝገብ",
    descriptionEn: "Track all administrator actions, permission shifts, and logins.",
    descriptionAm: "የአስተዳዳሪዎችን እንቅስቃሴዎች እና የደህንነት ክንውኖች ይከታተሉ።",
    iconName: "MdVerifiedUser",
    availableActions: ["view", "export"],
    superAdminOnly: true,
    category: "governance",
  },
  {
    id: "settings",
    labelEn: "System Settings",
    labelAm: "የስርዓት ቅንብሮች",
    descriptionEn: "Fellowship metadata, semester dates, and security rules.",
    descriptionAm: "አጠቃላይ የህብረቱን መረጃዎች እና የደህንነት ቅንብሮችን ይቀይሩ።",
    iconName: "MdSettings",
    availableActions: ["view", "edit"],
    superAdminOnly: true,
    category: "system",
  },
];

/**
 * Super Admin default permissions: all modules and all actions enabled
 */
export const SUPERADMIN_DEFAULT_PERMISSIONS: AdminPermissions = ALL_MODULES.reduce(
  (acc, mod) => {
    const def = MODULE_DEFINITIONS.find((m) => m.id === mod);
    const actions: ModuleActionMap = {};
    if (def) {
      def.availableActions.forEach((act) => {
        actions[act] = true;
      });
    }
    acc[mod] = actions;
    return acc;
  },
  {} as AdminPermissions
);

/**
 * Standard Admin default permissions (safe baseline for department leads)
 */
export const ADMIN_DEFAULT_PERMISSIONS: AdminPermissions = {
  applications: { view: true, approve: true, reject: true, export: true },
  members: { view: true, create: true, edit: true, delete: false, export: true },
  departments: { view: true, create: false, edit: false, delete: false },
  events: { view: true, create: true, edit: true, delete: false, publish: true },
  announcements: { view: true, create: true, edit: true, delete: false, publish: true },
  bible_prayer: { view: true, create: true, edit: true, delete: false },
  gallery: { view: true, create: true, delete: false },
  contact_messages: { view: true, edit: true, delete: false },
  cms: { view: false, edit: false, publish: false },
  admins: { view: false, create: false, edit: false, delete: false },
  permissions: { view: false, edit: false },
  audit_logs: { view: false, export: false },
  settings: { view: false, edit: false },
};

/**
 * Preset: Admissions Team Lead
 */
export const PRESET_ADMISSIONS_LEAD: AdminPermissions = {
  ...ADMIN_DEFAULT_PERMISSIONS,
  applications: { view: true, approve: true, reject: true, export: true },
  members: { view: true, create: true, edit: true, delete: false, export: true },
  events: { view: true, create: false, edit: false, delete: false, publish: false },
  announcements: { view: true, create: false, edit: false, delete: false, publish: false },
};

/**
 * Preset: Content & Media Coordinator
 */
export const PRESET_MEDIA_LEAD: AdminPermissions = {
  ...ADMIN_DEFAULT_PERMISSIONS,
  applications: { view: false, approve: false, reject: false, export: false },
  events: { view: true, create: true, edit: true, delete: true, publish: true },
  announcements: { view: true, create: true, edit: true, delete: true, publish: true },
  bible_prayer: { view: true, create: true, edit: true, delete: true },
  gallery: { view: true, create: true, delete: true },
  cms: { view: true, edit: true, publish: false },
};

/**
 * Preset: Read-Only Staff
 */
export const PRESET_READ_ONLY: AdminPermissions = ALL_MODULES.reduce((acc, mod) => {
  const def = MODULE_DEFINITIONS.find((m) => m.id === mod);
  if (!def?.superAdminOnly) {
    acc[mod] = { view: true };
  } else {
    acc[mod] = {};
  }
  return acc;
}, {} as AdminPermissions);

/**
 * Core check: Does an admin user have permission for a specific module and action?
 */
export function hasPermission(
  user: AdminUser | null | undefined,
  module: PermissionModule,
  action: PermissionAction
): boolean {
  if (!user) return false;
  if (user.status !== "active") return false;

  // Super Admin has global bypass
  if (user.role === "superadmin") return true;

  // Check if module is strictly superadmin-only
  const moduleDef = MODULE_DEFINITIONS.find((m) => m.id === module);
  if (moduleDef?.superAdminOnly) return false;

  // Check specific granted action
  return Boolean(user.permissions?.[module]?.[action]);
}

/**
 * Does an admin user have access to view or enter a module?
 */
export function canAccessModule(
  user: AdminUser | null | undefined,
  module: PermissionModule
): boolean {
  if (!user) return false;
  if (user.status !== "active") return false;

  // Super Admin can access all modules
  if (user.role === "superadmin") return true;

  const moduleDef = MODULE_DEFINITIONS.find((m) => m.id === module);
  if (moduleDef?.superAdminOnly) return false;

  // For CMS, allow access if admin has specific allowed CMS sections or permissions.cms
  if (module === "cms" && user.allowedCmsSections && user.allowedCmsSections.length > 0) {
    return true;
  }

  const modulePerms = user.permissions?.[module];
  if (!modulePerms) return false;

  // If view is true or any action is true
  return Object.values(modulePerms).some((val) => val === true);
}

/**
 * Check if a user is a valid active Super Admin
 */
export function isSuperAdmin(user: AdminUser | null | undefined): boolean {
  return Boolean(user && user.role === "superadmin" && user.status === "active");
}

/**
 * Check if a user is a valid active Admin
 */
export function isAdmin(user: AdminUser | null | undefined): boolean {
  return Boolean(user && (user.role === "admin" || user.role === "superadmin") && user.status === "active");
}

/**
 * Count total granted permissions vs total available
 */
export function countGrantedPermissions(permissions?: AdminPermissions): {
  granted: number;
  total: number;
} {
  let granted = 0;
  let total = 0;

  MODULE_DEFINITIONS.forEach((mod) => {
    mod.availableActions.forEach((act) => {
      total += 1;
      if (permissions?.[mod.id]?.[act]) {
        granted += 1;
      }
    });
  });

  return { granted, total };
}
