"use client";

import React, { useState } from "react";
import { MdMenuBook, MdVolunteerActivism, MdAdd, MdDelete } from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { canAccessModule } from "@/lib/permissions";
import AccessDenied from "@/components/admin/AccessDenied";
import {
  subscribeScriptures,
  subscribePrayerRequests,
  type ScriptureItem,
  type PrayerRequest,
} from "@/lib/biblePrayer";

export default function AdminBiblePrayerPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [scriptures, setScriptures] = useState<ScriptureItem[]>([]);
  const [prayers, setPrayers] = useState<PrayerRequest[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const unsubSc = subscribeScriptures((items) => {
      setScriptures(items);
      setLoading(false);
    });
    const unsubPr = subscribePrayerRequests((items) => {
      setPrayers(items);
    });
    return () => {
      unsubSc();
      unsubPr();
    };
  }, []);

  if (!canAccessModule(adminUser, "bible_prayer")) {
    return <AccessDenied module="bible_prayer" />;
  }

  return (
    <div className="space-y-6 pb-12">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
          <span>Ministry Operations</span>
          <span>&rarr;</span>
          <span className="text-secondary font-bold">Bible & Prayer</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
          {isAmh ? "የመጽሐፍ ቅዱስ እና የጸሎት ጥያቄዎች" : "Bible & Prayer Resources"}
        </h1>
        <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
          Scriptures and prayer chains for your department fellowship.
        </p>
      </div>

      {/* Scriptures Feed */}
      <div>
        <h2 className="text-base font-bold text-on-surface mb-3 flex items-center gap-2">
          <MdMenuBook className="text-secondary text-lg" />
          <span>{isAmh ? "የዕለቱ የመጽሐፍ ቅዱስ ጥቅሶች" : "Curated Scriptures"}</span>
        </h2>

        {loading ? (
          <div className="py-12 text-center text-xs text-on-surface-variant animate-pulse">
            Loading scriptures from Firestore...
          </div>
        ) : scriptures.length === 0 ? (
          <div className="p-6 rounded-2xl bg-surface-container-lowest border border-dashed border-surface-container-high/60 text-center text-xs text-on-surface-variant">
            No devotional scriptures curated yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scriptures.map((sc) => (
              <div
                key={sc.id}
                className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-secondary text-[11px] font-bold">
                    {sc.theme}
                  </span>
                  <h3 className="text-sm font-bold text-secondary font-serif mt-2">
                    {sc.reference}
                  </h3>
                  <p className="mt-2 text-xs font-serif italic text-on-surface leading-relaxed">
                    "{isAmh ? sc.verseAm : sc.verseEn}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Prayer Requests Wall */}
      <div>
        <h2 className="text-base font-bold text-on-surface mb-3 flex items-center gap-2">
          <MdVolunteerActivism className="text-secondary text-lg" />
          <span>{isAmh ? "የተማሪዎች የጸሎት ጥያቄዎች" : "Student Prayer Requests Wall"}</span>
        </h2>

        {prayers.length === 0 ? (
          <div className="p-6 rounded-2xl bg-surface-container-lowest border border-dashed border-surface-container-high/60 text-center text-xs text-on-surface-variant">
            No active prayer requests submitted yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prayers.map((pr) => (
              <div
                key={pr.id}
                className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-on-surface">{pr.topic}</span>
                  <span className="text-[10px] text-on-surface-variant">{pr.date}</span>
                </div>
                <p className="text-on-surface-variant leading-relaxed">{pr.request}</p>
                <div className="text-[10px] text-secondary font-semibold">
                  Submitted by {pr.name} ({pr.campus}) • {pr.prayedCount || 0} prayed
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
