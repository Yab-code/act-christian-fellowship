export type PermissionModule =
  | "applications"
  | "members"
  | "departments"
  | "events"
  | "announcements"
  | "bible_prayer"
  | "gallery"
  | "contact_messages"
  | "cms"
  | "admins"
  | "permissions"
  | "audit_logs"
  | "settings";

export type PermissionAction =
  | "view"
  | "create"
  | "edit"
  | "delete"
  | "publish"
  | "approve"
  | "reject"
  | "export";

export type ModuleActionMap = Partial<Record<PermissionAction, boolean>>;

export type AdminPermissions = Partial<Record<PermissionModule, ModuleActionMap>>;

export interface ModuleDefinition {
  id: PermissionModule;
  labelEn: string;
  labelAm: string;
  descriptionEn: string;
  descriptionAm: string;
  iconName: string;
  availableActions: PermissionAction[];
  superAdminOnly?: boolean;
  category: "governance" | "directory" | "ministry" | "system";
}
