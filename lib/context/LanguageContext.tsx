"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "am";

export interface Translations {
  [key: string]: {
    en: string;
    am: string;
  };
}

export const translations: Translations = {
  // Navigation
  nav_home: { en: "Home", am: "መነሻ" },
  nav_about: { en: "About", am: "ስለ እኛ" },
  nav_events: { en: "Events", am: "መርሐግብራት" },
  nav_bible_prayer: { en: "Bible & Prayer", am: "መጽሐፍ ቅዱስ እና ጸሎት" },
  nav_contact: { en: "Contact", am: "ያግኙን" },
  nav_join: { en: "Join Fellowship", am: "ህብረቱን ይቀላቀሉ" },
  nav_admin_console: { en: "Admin Console", am: "አስተዳዳሪ ኮንሶል" },
  nav_super_admin: { en: "Super Admin", am: "ዋና አስተዳዳሪ" },

  // Admin Navigation
  admin_dashboard: { en: "Executive Overview", am: "ዋና ዳሽቦርድ" },
  admin_applications: { en: "Admissions & Registry", am: "የማመልከቻዎች ዝርዝር" },
  admin_members: { en: "Member Directory", am: "የአባላት ማውጫ" },
  admin_administrators: { en: "Staff & Provisioning", am: "አስተዳዳሪዎችና ሹመት" },
  admin_permissions: { en: "Access Matrix", am: "የፈቃዶች ሰንጠረዥ" },
  admin_super_admin_nav: { en: "Super Admin Command", am: "ዋና መቆጣጠሪያ" },
  admin_events_cms: { en: "Events Calendar CMS", am: "የመርሐግብራት አስተዳደር" },
  admin_resources_cms: { en: "Bible Resources CMS", am: "የመጽሐፍ ቅዱስ ሀብቶች" },
  admin_announcements_cms: { en: "Telegram Push CMS", am: "የቴሌግራም መልዕክት አስተዳደር" },

  // Common UI labels
  language: { en: "Language", am: "ቋንቋ" },
  theme: { en: "Theme", am: "ገጽታ" },
  dark: { en: "Dark", am: "ጨለማ" },
  light: { en: "Light", am: "ብርሃን" },
  search: { en: "Search", am: "ፈልግ" },
  filter: { en: "Filter", am: "አጣራ" },
  all: { en: "All", am: "ሁሉም" },
  status: { en: "Status", am: "ሁኔታ" },
  actions: { en: "Actions", am: "ተግባራት" },
  active: { en: "Active", am: "ንቁ" },
  pending: { en: "Pending", am: "ተጠባባቂ" },
  approved: { en: "Approved", am: "የጸደቀ" },
  rejected: { en: "Declined", am: "ውድቅ የተደረገ" },
  save: { en: "Save", am: "አስቀምጥ" },
  cancel: { en: "Cancel", am: "ሰርዝ" },
  close: { en: "Close", am: "ዝጋ" },
  export_csv: { en: "Export CSV", am: "CSV ላክ" },
  review: { en: "Review", am: "ገምግም" },
  approve: { en: "Approve", am: "አጽድቅ" },
  decline: { en: "Decline", am: "ውድቅ አድርግ" },
  publish: { en: "Publish", am: "አትም" },
  batch_welcome: { en: "Batch Welcome", am: "የጋራ አቀባበል" },
  register_member: { en: "Register Member", am: "አባል መዝግብ" },
  create_admin: { en: "Create Administrator", am: "አዲስ አስተዳዳሪ ሹም" },
  emergency_lockdown: { en: "Emergency Lockdown", am: "አስቸኳይ መቆለፊያ" },
  release_lockdown: { en: "Release Lockdown", am: "መቆለፊያውን አንሳ" },

  // Admin Dashboard
  admin_welcome_title: { en: "Welcome back, Pastor Daniel", am: "እንኳን ደህና መጡ ፓስተር ዳንኤል" },
  admin_live_sync: { en: "Firebase Live Sync Active", am: "የፋየርቤዝ የቀጥታ ግንኙነት ንቁ ነው" },
  admin_publish_broadcast: { en: "Publish Broadcast", am: "የህብረት ማስታወቂያ አትም" },
  admin_review_apps: { en: "Review Applications", am: "ማመልከቻዎችን ገምግም" },
  admin_new_event: { en: "New Event", am: "አዲስ መርሐግብር" },
  admin_total_apps: { en: "Total Apps", am: "አጠቃላይ ማመልከቻዎች" },
  admin_pending_apps: { en: "Pending Apps", am: "ተጠባባቂ ማመልከቻዎች" },
  admin_active_members: { en: "Active Members", am: "ንቁ አባላት" },
  admin_events_next: { en: "Events Next", am: "ቀጣይ መርሐግብራት" },
  admin_prayer_wall: { en: "Prayer Wall", am: "የጸሎት ጥያቄዎች" },
  admin_chapters: { en: "Campus Chapters", am: "የግቢ ክፍሎች" },
  admin_shortcuts: { en: "Management Shortcuts", am: "ፈጣን ማስተዳደሪያዎች" },
  admin_pending_queue: { en: "Pending Applicant Review Queue", am: "የአዳዲስ ተማሪዎች ማመልከቻ መገምገሚያ" },
  admin_devotional_title: { en: "Leadership Devotional", am: "የአመራር ቃል" },

  // CMS Content Translations
  cms_title: { en: "Fellowship CMS & Content Manager", am: "የህብረቱ ይዘት ማስተዳደሪያ (CMS)" },
  cms_bilingual_notice: { en: "Content displayed in selected language (English / አማርኛ)", am: "ይዘቱ በተመረጠው ቋንቋ ይታያል (English / አማርኛ)" },
  cms_english_tab: { en: "English Version", am: "የእንግሊዝኛ ይዘት" },
  cms_amharic_tab: { en: "Amharic Version (አማርኛ)", am: "የአማርኛ ይዘት" },

  // Public Home Page
  home_hero_tag: { en: "Christian Campus Fellowship", am: "የዩኒቨርሲቲ ክርስቲያን ተማሪዎች ህብረት" },
  home_hero_title_1: { en: "Rooted in Faith.", am: "በእምነት የጸና።" },
  home_hero_title_2: { en: "United on Campus.", am: "በግቢው የተባበረ።" },
  home_hero_subtitle: {
    en: "A vibrant collegiate community walking together in Christ across universities, academic faculties, and dorm fellowships.",
    am: "በየዩኒቨርሲቲው፣ በየፋካልቲውና በየዶርሙ በክርስቶስ ፍቅር አብሮ የሚጓዝ ንቁ የተማሪዎች ህብረት።"
  },
  home_join_cta: { en: "Join the Fellowship", am: "ህብረቱን ይቀላቀሉ" },
  home_events_cta: { en: "Explore Weekly Events", am: "ሳምንታዊ መርሐግብራትን ይመልከቱ" },

  // Footer
  footer_tagline: {
    en: "Transforming university campus life through authentic faith, deep biblical fellowship, and loving community across all ACT campuses.",
    am: "በእውነተኛ እምነት፣ በጥልቅ የመጽሐፍ ቅዱስ ህብረት እና በፍቅር በሁሉም የዩኒቨርሲቲ ግቢዎች ውስጥ የተማሪዎችን ሕይወት መለወጥ።"
  },
  footer_quick_links: { en: "Quick Links", am: "ፈጣን አገናኞች" },
  footer_connect: { en: "Connect & Prayer", am: "ግንኙነት እና ጸሎት" },
  footer_rights: { en: "All rights reserved. ACT Christian Fellowship.", am: "መብቱ በህግ የተጠበቀ ነው። የኤሲቲ ክርስቲያን ህብረት።" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
  tObj: <T>(enVal: T, amVal: T) => T;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("act_language") as Language | null;
    if (saved === "en" || saved === "am") {
      setLanguageState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("act_language", lang);
    document.documentElement.lang = lang;
  };

  const toggleLanguage = () => {
    const next = language === "en" ? "am" : "en";
    setLanguage(next);
  };

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language] || translations[key]["en"] || key;
    }
    return key;
  };

  const tObj = <T,>(enVal: T, amVal: T): T => {
    return language === "am" ? amVal : enVal;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, tObj }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
