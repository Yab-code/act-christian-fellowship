"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  MdLock,
  MdEmail,
  MdShield,
  MdSecurity,
  MdArrowBack,
  MdError,
  MdLogin,
  MdWarning,
} from "react-icons/md";
import Logo from "@/components/Logo";
import ThemeLanguageToggle from "@/components/ThemeLanguageToggle";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect");

  const { adminUser, signIn, demoLogin, error: authError } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // If already logged in, redirect based on role
  useEffect(() => {
    if (adminUser && adminUser.status === "active") {
      if (redirectUrl) {
        router.push(redirectUrl);
      } else if (adminUser.role === "superadmin") {
        router.push("/superadmin");
      } else {
        router.push("/admin");
      }
    }
  }, [adminUser, redirectUrl, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMessage(
        isAmh
          ? "እባክዎ ኢሜይል እና የይለፍ ቃል ያስገቡ።"
          : "Please provide both administrator email and password."
      );
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const loggedInAdmin = await signIn(email, password);
      if (loggedInAdmin.role === "superadmin") {
        router.push("/superadmin");
      } else {
        router.push("/admin");
      }
    } catch (err: unknown) {
      setErrorMessage((err as Error).message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async (role: "superadmin" | "admin" | "inactive") => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const user = await demoLogin(role);
      if (user.role === "superadmin") {
        router.push("/superadmin");
      } else {
        router.push("/admin");
      }
    } catch (err: unknown) {
      setErrorMessage((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between p-4 sm:p-6 lg:p-8 transition-colors duration-200">
      {/* Top Bar with Brand & Theme/Language Switcher */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2">
          <Logo />
        </Link>
        <div className="flex items-center gap-3">
          <ThemeLanguageToggle />
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <MdArrowBack className="text-[16px]" />
            <span>{isAmh ? "ወደ ዋናው ድረ-ገጽ" : "Back to Website"}</span>
          </Link>
        </div>
      </div>

      {/* Main Login Card Container */}
      <div className="max-w-md w-full mx-auto my-8">
        <div className="bg-surface-container-lowest border border-surface-container-high/80 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          {/* Subtle Accent Glow */}
          <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-secondary-fixed/30 blur-2xl pointer-events-none" />

          {/* Heading */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-primary-container text-secondary flex items-center justify-center mb-3 shadow-sm border border-secondary/20">
              <MdShield className="text-[28px]" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-on-surface tracking-tight">
              {isAmh ? "የአስተዳዳሪ ፖርታል" : "Administrative Portal"}
            </h1>
            <p className="text-xs text-on-surface-variant mt-1 max-w-xs">
              {isAmh
                ? "ለህብረቱ መሪዎች እና አስተዳዳሪዎች የተዘጋጀ ደህንነቱ የተጠበቀ መግቢያ"
                : "Secure governance and faculty fellowship access console"}
            </p>
          </div>

          {/* Policy Notice: No Student Accounts Allowed */}
          <div className="mb-5 p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/70 flex items-start gap-2.5">
            <MdWarning className="text-secondary text-[20px] shrink-0 mt-0.5" />
            <div className="text-[11px] text-on-surface-variant leading-relaxed">
              <span className="font-bold text-on-surface">
                {isAmh ? "ማሳሰቢያ: " : "Administrative Staff Only: "}
              </span>
              {isAmh
                ? "ይህ ፖርታል ለህብረቱ ሰራተኞች እና የበላይ አስተዳዳሪዎች ብቻ ነው። የተማሪ አካውንቶች አይፈቀዱም።"
                : "Only designated Fellowship Administrators possess access. Student accounts and public registrations are blocked."}
            </div>
          </div>

          {/* Error Banner */}
          {(errorMessage || authError) && (
            <div className="mb-5 p-3.5 rounded-2xl bg-error-container text-on-error-container text-xs font-semibold flex items-start gap-2 animate-in fade-in duration-200">
              <MdError className="text-[18px] shrink-0 mt-0.5" />
              <span>{errorMessage || authError}</span>
            </div>
          )}

          {/* Sign In Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-on-surface mb-1.5 uppercase tracking-wider">
                {isAmh ? "የአስተዳዳሪ ኢሜይል" : "Administrator Email"}
              </label>
              <div className="relative">
                <MdEmail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@actfellowship.campus.edu"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-on-surface mb-1.5 uppercase tracking-wider">
                {isAmh ? "የይለፍ ቃል" : "Security Password"}
              </label>
              <div className="relative">
                <MdLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <MdLogin className="text-[18px]" />
              )}
              <span>{isAmh ? "ግባ" : "Sign In to Portal"}</span>
            </button>
          </form>

          {/* Evaluation / Quick Demo Switcher Section */}
          <div className="mt-6 pt-5 border-t border-surface-container-high/60">
            <span className="block text-center text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-2.5">
              {isAmh ? "ፈጣን የፈተና መግቢያዎች (Quick Demo Evaluation)" : "Instant Demo Profile Evaluation"}
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo("superadmin")}
                className="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-surface-container-high/70 flex flex-col items-center text-center transition-all group"
              >
                <div className="flex items-center gap-1 text-secondary font-bold text-xs">
                  <MdSecurity className="text-[16px]" />
                  <span>Super Admin</span>
                </div>
                <span className="text-[10px] text-on-surface-variant mt-0.5">
                  Rev. Dr. Emmanuel Vance
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo("admin")}
                className="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-surface-container-high/70 flex flex-col items-center text-center transition-all group"
              >
                <div className="flex items-center gap-1 text-on-surface font-bold text-xs">
                  <MdShield className="text-[16px] text-secondary" />
                  <span>Dept Admin</span>
                </div>
                <span className="text-[10px] text-on-surface-variant mt-0.5">
                  Marcus Wright (CompSci)
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleQuickDemo("inactive")}
              className="w-full mt-2 py-1.5 px-3 rounded-lg bg-surface-container-low hover:bg-rose-500/10 text-on-surface-variant hover:text-rose-600 text-[11px] font-semibold transition-colors flex items-center justify-center gap-1"
            >
              <span>Test Inactive / Suspended Account Block</span>
            </button>
          </div>
        </div>

        <div className="text-center mt-6 text-xs text-on-surface-variant">
          ACT Christian Fellowship • Powered by Firebase & Vercel Edge
        </div>
      </div>

      <div className="max-w-6xl mx-auto w-full text-center text-[11px] text-on-surface-variant/70">
        All access events are cryptographically audited and logged in the Firestore security ledger.
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface flex items-center justify-center p-4">
          <div className="w-8 h-8 border-2 border-secondary border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
