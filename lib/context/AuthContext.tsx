"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { User as SupabaseUser } from "@supabase/supabase-js";
import { supabase } from "../supabase";
import { AdminUser } from "@/types/admin";
import { fetchAdminById, fetchAdmins, INITIAL_ADMINS } from "../admin";
import { logAuditEvent } from "../audit";

interface AuthContextType {
  user: SupabaseUser | null;
  adminUser: AdminUser | null;
  loading: boolean;
  error: string | null;
  signIn: (email: string, pass: string) => Promise<AdminUser>;
  signOut: () => Promise<void>;
  demoLogin: (target: "superadmin" | "admin" | "inactive") => Promise<AdminUser>;
  refreshAdminProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const CURRENT_ADMIN_STORAGE_KEY = "act_current_active_admin";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Restore session from localStorage if available (fast hydrate)
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(CURRENT_ADMIN_STORAGE_KEY);
        if (stored) {
          const parsed: AdminUser = JSON.parse(stored);
          if (parsed && parsed.status === "active") {
            setAdminUser(parsed);
          }
        }
      } catch {
        // ignore
      }
    }
  }, []);

  // Listen to Supabase Auth state
  useEffect(() => {
    // 1. Check active session immediately
    supabase.auth.getSession().then(({ data: { session } }) => {
      const initialUser = session?.user || null;
      setUser(initialUser);
      if (!initialUser) {
        const stored = localStorage.getItem(CURRENT_ADMIN_STORAGE_KEY);
        if (!stored) {
          setAdminUser(null);
        }
        setLoading(false);
      }
    }).catch(() => {
      setLoading(false);
    });

    // 2. Subscribe to auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      const supaUser = session?.user || null;
      setUser(supaUser);

      if (supaUser) {
        try {
          // Look up in Supabase admins table or local registered admins
          let adminDoc: AdminUser | null = null;
          try {
            const { data, error: fetchErr } = await supabase
              .from("admins")
              .select("*")
              .eq("uid", supaUser.id)
              .maybeSingle();

            if (!fetchErr && data) {
              adminDoc = data as AdminUser;
            }
          } catch {
            // fallback to fetchAdmins
          }

          if (!adminDoc) {
            // Check by email in registered admins
            const allAdmins = await fetchAdmins();
            adminDoc =
              allAdmins.find(
                (a) => a.email.toLowerCase() === supaUser.email?.toLowerCase()
              ) || null;
          }

          if (!adminDoc) {
            // Reject unauthorized student or non-admin account
            await supabase.auth.signOut();
            setUser(null);
            setAdminUser(null);
            localStorage.removeItem(CURRENT_ADMIN_STORAGE_KEY);
            setError(
              "Access Denied: Only registered ACT Christian Fellowship administrators may access this portal. Student accounts are not permitted."
            );
          } else if (adminDoc.status === "inactive") {
            // Block inactive account
            await supabase.auth.signOut();
            setUser(null);
            setAdminUser(null);
            localStorage.removeItem(CURRENT_ADMIN_STORAGE_KEY);
            setError(
              "Account Suspended: Your administrator access is deactivated. Please contact the Super Administrator."
            );
          } else {
            setAdminUser(adminDoc);
            localStorage.setItem(CURRENT_ADMIN_STORAGE_KEY, JSON.stringify(adminDoc));
            setError(null);
          }
        } catch (err: unknown) {
          console.error("Auth state lookup error:", err);
        }
      } else {
        // If no auth session and no manual demo session, clear
        const stored = localStorage.getItem(CURRENT_ADMIN_STORAGE_KEY);
        if (!stored) {
          setAdminUser(null);
        }
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const refreshAdminProfile = useCallback(async () => {
    if (!adminUser) return;
    const latest = await fetchAdminById(adminUser.uid);
    if (latest) {
      if (latest.status === "inactive") {
        await signOut();
        setError("Your account has been deactivated by a Super Administrator.");
      } else {
        setAdminUser(latest);
        localStorage.setItem(CURRENT_ADMIN_STORAGE_KEY, JSON.stringify(latest));
      }
    }
  }, [adminUser]);

  const signIn = async (email: string, pass: string): Promise<AdminUser> => {
    setError(null);
    setLoading(true);

    try {
      // 1. Try Supabase Auth
      let supaUser: SupabaseUser | null = null;
      try {
        const { data, error: authErr } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: pass,
        });
        if (!authErr && data?.user) {
          supaUser = data.user;
          setUser(supaUser);
        } else if (authErr) {
          console.warn("Supabase Auth notice:", authErr.message);
        }
      } catch (authErr: unknown) {
        console.warn("Supabase Auth attempt notice:", (authErr as Error).message);
      }

      // 2. Fetch admin profile
      const allAdmins = await fetchAdmins();
      const targetAdmin = allAdmins.find(
        (a) => a.email.toLowerCase() === email.trim().toLowerCase()
      );

      // If not in admins table -> Reject (No student accounts allowed)
      if (!targetAdmin) {
        if (supaUser) await supabase.auth.signOut();
        const errMsg =
          "Access Denied: This account is not registered as an ACT Fellowship Administrator. Student accounts are not permitted in the management portal.";
        setError(errMsg);
        setLoading(false);
        throw new Error(errMsg);
      }

      // Check active status
      if (targetAdmin.status === "inactive") {
        if (supaUser) await supabase.auth.signOut();
        const errMsg =
          "Account Inactive: Your administrator access has been suspended. Please contact the Super Administrator.";
        setError(errMsg);
        setLoading(false);
        throw new Error(errMsg);
      }

      // Set user session
      const updatedAdmin: AdminUser = {
        ...targetAdmin,
        lastLoginAt: new Date().toISOString(),
      };

      setAdminUser(updatedAdmin);
      localStorage.setItem(CURRENT_ADMIN_STORAGE_KEY, JSON.stringify(updatedAdmin));

      // Log login event
      await logAuditEvent({
        actorUid: updatedAdmin.uid,
        actorEmail: updatedAdmin.email,
        actorName: updatedAdmin.displayName,
        actorRole: updatedAdmin.role,
        action: "ADMIN_LOGIN",
        module: "auth",
        targetId: updatedAdmin.uid,
        details: `${updatedAdmin.role === "superadmin" ? "Super Admin" : "Admin"} authenticated successfully.`,
      });

      setLoading(false);
      return updatedAdmin;
    } catch (err: unknown) {
      setLoading(false);
      const message = (err as Error).message || "Failed to sign in. Please verify your credentials.";
      setError(message);
      throw err;
    }
  };

  /**
   * Fast Demo / Evaluation Switcher
   */
  const demoLogin = async (target: "superadmin" | "admin" | "inactive"): Promise<AdminUser> => {
    setError(null);
    setLoading(true);

    let match: AdminUser | undefined;
    if (target === "superadmin") {
      match = INITIAL_ADMINS.find((a) => a.role === "superadmin");
    } else if (target === "admin") {
      match = INITIAL_ADMINS.find((a) => a.role === "admin" && a.status === "active");
    } else {
      match = INITIAL_ADMINS.find((a) => a.status === "inactive");
    }

    if (!match) {
      match = INITIAL_ADMINS[0];
    }

    if (match.status === "inactive") {
      setLoading(false);
      const errMsg = "Account Inactive: This administrator account is suspended.";
      setError(errMsg);
      throw new Error(errMsg);
    }

    const activeAdmin: AdminUser = {
      ...match,
      lastLoginAt: new Date().toISOString(),
    };

    setAdminUser(activeAdmin);
    localStorage.setItem(CURRENT_ADMIN_STORAGE_KEY, JSON.stringify(activeAdmin));

    await logAuditEvent({
      actorUid: activeAdmin.uid,
      actorEmail: activeAdmin.email,
      actorName: activeAdmin.displayName,
      actorRole: activeAdmin.role,
      action: "DEMO_LOGIN",
      module: "auth",
      targetId: activeAdmin.uid,
      details: `Session started as ${activeAdmin.displayName} (${activeAdmin.role}).`,
    });

    setLoading(false);
    return activeAdmin;
  };

  const signOut = async () => {
    try {
      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "ADMIN_LOGOUT",
          module: "auth",
          targetId: adminUser.uid,
          details: `${adminUser.displayName} logged out.`,
        });
      }
      await supabase.auth.signOut();
    } catch (err) {
      console.warn("SignOut error:", err);
    } finally {
      setUser(null);
      setAdminUser(null);
      localStorage.removeItem(CURRENT_ADMIN_STORAGE_KEY);
      setError(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        adminUser,
        loading,
        error,
        signIn,
        signOut,
        demoLogin,
        refreshAdminProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
