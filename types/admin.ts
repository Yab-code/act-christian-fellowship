import { AdminPermissions, PermissionModule } from "./permissions";

export type UserRole = "superadmin" | "admin";

export type AdminStatus = "active" | "inactive";

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  status: AdminStatus;
  departmentId?: string; // e.g. "comp-sci", "business", or "all"
  departmentName?: string; // e.g. "Computer Science", "Business"
  isDepartmentScoped?: boolean;
  permissions: AdminPermissions;
  allowedCmsSections?: string[]; // CMS section IDs this administrator is permitted to manage
  avatarUrl?: string;
  phone?: string;
  title?: string; // e.g. "Fellowship Lead", "Ministry Coordinator"
  createdAt: string;
  lastLoginAt?: string;
  createdBy?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string; // e.g. "CS", "BIZ", "ENG", "HEALTH"
  description: string;
  leadName?: string;
  leadEmail?: string;
  memberCount: number;
  activeAdminsCount?: number;
  createdAt: string;
  status: "active" | "inactive";
}

export interface AuditLog {
  id: string;
  actorUid: string;
  actorEmail: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  module: PermissionModule | "auth" | "system";
  targetId?: string;
  details: string;
  metadata?: Record<string, unknown>;
  timestamp: string;
}
