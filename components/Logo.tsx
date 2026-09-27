"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useCMS } from "@/lib/context/CMSContext";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Logo({
  className = "",
  showText = true,
  size = "md",
}: LogoProps) {
  const { language } = useLanguage();
  const isAmh = language === "am";
  const { getSectionData } = useCMS();
  const siteGlobal = getSectionData("site_global");

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      <div
        className={`${sizeClasses[size]} rounded-xl bg-[#121a2d] p-1 flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-105 transition-transform shrink-0 border border-white/10`}
      >
        <img
          src="/logo.png"
          alt="ACT Christian Fellowship"
          className="w-full h-full object-contain rounded-lg"
        />
      </div>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className="font-bold tracking-tight text-on-surface text-[16px] sm:text-[17px] font-sans">
            {isAmh ? siteGlobal.siteNameAm : siteGlobal.siteNameEn}
          </span>
          <span className="text-[9.5px] uppercase tracking-wider font-semibold text-secondary">
            {isAmh ? siteGlobal.taglineAm : siteGlobal.taglineEn}
          </span>
        </div>
      )}
    </Link>
  );
}
