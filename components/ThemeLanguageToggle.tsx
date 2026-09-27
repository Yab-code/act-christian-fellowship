"use client";

import React from "react";
import { useTheme } from "@/lib/context/ThemeContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { MdLightMode, MdDarkMode, MdLanguage } from "react-icons/md";

interface ThemeLanguageToggleProps {
  compact?: boolean;
}

export default function ThemeLanguageToggle({ compact = false }: ThemeLanguageToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-surface-container border border-surface-container-high/60 shadow-2xs">
      {/* Language Toggle Button */}
      <button
        type="button"
        onClick={toggleLanguage}
        title={language === "en" ? "ወደ አማርኛ ቀይር (Switch to Amharic)" : "Switch to English"}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold text-on-surface hover:bg-surface-container-high transition-colors"
      >
        <MdLanguage className="text-[15px] text-secondary" />
        <span>{language === "en" ? "ENG" : "አማርኛ"}</span>
      </button>

      {/* Theme Toggle Button */}
      <button
        type="button"
        onClick={toggleTheme}
        title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
        aria-label="Toggle Theme"
        className="p-1.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
      >
        {theme === "light" ? (
          <MdDarkMode className="text-[17px] text-secondary" />
        ) : (
          <MdLightMode className="text-[17px] text-amber-400" />
        )}
      </button>
    </div>
  );
}
