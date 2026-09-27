"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import PublicLayout from "@/components/PublicLayout";
import {
  MdArrowForward,
  MdSchool,
  MdGroups,
  MdEventRepeat,
  MdVolunteerActivism,
  MdChevronRight,
  MdMenuBook,
  MdFormatQuote,
  MdFavorite,
  MdSchedule,
  MdLocationOn,
  MdFrontHand,
  MdMusicNote,
  MdCelebration,
  MdHandshake,
  MdMilitaryTech,
  MdSend,
  MdCampaign,
} from "react-icons/md";
import type { IconType } from "react-icons";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useCMS } from "@/lib/context/CMSContext";
import { subscribeEvents, EventItem } from "@/lib/events";
import { subscribeAnnouncements, AnnouncementItem } from "@/lib/announcements";

interface Pillar {
  title: string;
  icon: IconType;
  desc: string;
}

export default function HomePage() {
  const { t, language } = useLanguage();
  const isAmh = language === "am";
  const { getSectionData } = useCMS();

  const hero = getSectionData("home_hero");
  const about = getSectionData("home_about");
  const gatherings = getSectionData("home_gatherings");
  const verse = getSectionData("home_verse");
  const cta = getSectionData("home_cta");

  const [liveEvents, setLiveEvents] = useState<EventItem[]>([]);
  const [liveAnnouncements, setLiveAnnouncements] = useState<AnnouncementItem[]>([]);

  useEffect(() => {
    const unsubEvents = subscribeEvents((items) => {
      setLiveEvents(items.filter((e) => e.published !== false));
    });
    const unsubAnns = subscribeAnnouncements((items) => {
      setLiveAnnouncements(items);
    });
    return () => {
      unsubEvents();
      unsubAnns();
    };
  }, []);

  const pillars: Pillar[] = [
    {
      title: isAmh ? "የመጽሐፍ ቅዱስ ጥናት" : "Bible Study",
      icon: MdMenuBook,
      desc: isAmh
        ? "ለተማሪዎች ሕይወት፣ ለሙያ ጥሪና ለመንፈሳዊ እድገት ጠቃሚ የሆነ የቃሉ ጥናት።"
        : "Practical Scripture examination relevant to tough college questions, ethics, vocational calling, and personal growth.",
    },
    {
      title: isAmh ? "የጸሎት ህብረት" : "Prayer",
      icon: MdFrontHand,
      desc: isAmh
        ? "ሳምንታዊ የግቢ ጸሎት፣ የጠዋት ምልጃና ለዩኒቨርሲቲው የሚደረግ ምልጃ።"
        : "Weekly campus prayer walks, intercession circles, and quiet contemplative mornings lifting our schools and world.",
    },
    {
      title: isAmh ? "የአምልኮ ጊዜ" : "Worship",
      icon: MdMusicNote,
      desc: isAmh
        ? "በተማሪዎች የሚመራ ህያውና ልብን ወደ እግዚአብሔር የሚያቀርብ አምልኮ።"
        : "Student-led praise with acoustic guitars, vocal harmonies, and contemplative music that centers our attention on the Lord.",
    },
    {
      title: isAmh ? "የተማሪዎች ወዳጅነት" : "Student Fellowship",
      icon: MdCelebration,
      desc: isAmh
        ? "እውነተኛ የዕድሜ ልክ ወዳጅነት የሚፈጠርበት የጋራ ምሳ፣ የጨዋታና የደስታ ጊዜ።"
        : "Shared potlucks, game nights, campus lawn spikeball, and late-night diner runs where true lifelong friends are formed.",
    },
    {
      title: isAmh ? "ማህበራዊ አገልግሎት" : "Outreach",
      icon: MdHandshake,
      desc: isAmh
        ? "በግቢ ውስጥ ላሉ ሰራተኞችና ለአካባቢው ማህበረሰብ ፍቅርን በተግባር ማሳየት።"
        : "Putting love into action by blessing campus service workers, assisting local shelters, and blessing city communities.",
    },
    {
      title: isAmh ? "ክርስቲያናዊ አመራር" : "Christian Leadership",
      icon: MdMilitaryTech,
      desc: isAmh
        ? "ቀጣዩን ትውልድ በሥነ-ምግባርና በእምነት የሚያዘጋጅ የአመራር ስልጠና።"
        : "Hands-on discipleship, ministry internships, and vocational seminars training moral courage for the marketplace.",
    },
  ];
  return (
    <PublicLayout>
      <div className="flex flex-col w-full">
        {/* 1. HERO SECTION */}
        <section className="relative w-full overflow-hidden bg-surface-container-low pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Text / CTA */}
              <div className="lg:col-span-7 flex flex-col items-start gap-5 z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-highest text-secondary text-xs uppercase tracking-wider font-bold">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  {isAmh ? hero.badgeAm : hero.badgeEn}
                </div>
                <h1 className="font-extrabold tracking-tight text-on-surface text-3xl sm:text-4xl lg:text-5xl lg:leading-tight">
                  {isAmh ? hero.headlineAm : hero.headlineEn}
                </h1>
                <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
                  {isAmh ? hero.subtitleAm : hero.subtitleEn}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={hero.primaryCtaLink || "/join-apply"}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary text-sm font-bold tracking-wide hover:bg-primary-container transition-all shadow-md hover:shadow-lg"
                  >
                    {isAmh ? hero.primaryCtaTextAm : hero.primaryCtaTextEn}
                    <MdArrowForward className="text-[18px]" />
                  </Link>
                  <Link
                    href={hero.secondaryCtaLink || "/events"}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-all"
                  >
                    {isAmh ? hero.secondaryCtaTextAm : hero.secondaryCtaTextEn}
                  </Link>
                </div>

                {/* Quick Stats Pills */}
                <div className="flex flex-wrap items-center gap-2.5 pt-4">
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest shadow-xs border border-surface-container-high/50">
                    <MdSchool className="text-primary text-[20px]" />
                    <span className="text-xs sm:text-sm font-bold text-on-surface">
                      {hero.stat1Num} {isAmh ? hero.stat1LabelAm : hero.stat1LabelEn}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest shadow-xs border border-surface-container-high/50">
                    <MdGroups className="text-on-tertiary-container text-[20px]" />
                    <span className="text-xs sm:text-sm font-bold text-on-surface">
                      {hero.stat2Num} {isAmh ? hero.stat2LabelAm : hero.stat2LabelEn}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest shadow-xs border border-surface-container-high/50">
                    <MdEventRepeat className="text-secondary text-[20px]" />
                    <span className="text-xs sm:text-sm font-bold text-on-surface">
                      {hero.stat3Num} {isAmh ? hero.stat3LabelAm : hero.stat3LabelEn}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Hero Image Card */}
              <div className="lg:col-span-5 relative mt-6 lg:mt-0">
                <div className="relative rounded-3xl overflow-hidden shadow-xl bg-surface-container border border-surface-container-high/60 group">
                  <img
                    alt="College students in genuine Christian community gathering outside"
                    className="w-full h-[380px] sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
                    src={hero.heroImage || "/images/students_gathered.png"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-primary-container/20 to-transparent flex flex-col justify-end p-6">
                    <span className="text-xs text-white/80 uppercase font-semibold tracking-wider">
                      {isAmh ? "የካምፓስ ህብረት" : "Campus Gathering"}
                    </span>
                    <p className="text-xl font-bold text-white">
                      {isAmh ? "የተማሪዎች ሳምንታዊ ህብረት" : "Collegiate Fellowship"}
                    </p>
                  </div>
                </div>

                {/* Overlapping Badge */}
                <div className="absolute -bottom-4 -left-4 bg-surface-container-lowest p-3.5 rounded-2xl shadow-lg border border-surface-container-high hidden sm:flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                    <MdVolunteerActivism className="text-[22px]" />
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant font-medium">
                      Founded on Grace
                    </p>
                    <p className="text-sm font-bold text-on-surface">
                      Rooted in Christ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. WELCOME / WHO WE ARE */}
        <section className="w-full py-14 sm:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Media Card */}
              <div className="lg:col-span-6 relative order-2 lg:order-1">
                <div className="rounded-3xl overflow-hidden shadow-md bg-surface-container-low group border border-surface-container-high/60">
                  <img
                    alt="Students in fellowship"
                    className="w-full h-[340px] sm:h-[400px] object-cover group-hover:scale-102 transition-transform duration-500"
                    src={about.image || "/images/students_worship.png"}
                  />
                </div>
                {/* Accent Quote Overlay */}
                <div className="absolute bottom-4 right-4 bg-surface-container-lowest/95 backdrop-blur-md p-4 rounded-2xl shadow-md max-w-xs hidden sm:block border border-surface-container-high/50">
                  <p className="font-editorial-quote text-sm sm:text-base italic text-on-surface">
                    &ldquo;{isAmh ? about.quoteAm : about.quoteEn}&rdquo;
                  </p>
                  <p className="text-xs text-secondary font-semibold mt-1">
                    — {isAmh ? about.quoteAuthorAm : about.quoteAuthorEn}
                  </p>
                </div>
              </div>

              {/* Welcome Text */}
              <div className="lg:col-span-6 flex flex-col items-start gap-4 order-1 lg:order-2">
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                  {isAmh ? about.tagAm : about.tagEn}
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface tracking-tight">
                  {isAmh ? about.titleAm : about.titleEn}
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {isAmh ? about.paragraph1Am : about.paragraph1En}
                </p>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {isAmh ? about.paragraph2Am : about.paragraph2En}
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors"
                  >
                    {isAmh ? "ስለ እኛ የበለጠ ይወቁ" : "Learn More About Us"}
                    <MdChevronRight className="text-[18px]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SCRIPTURE / VERSE OF THE WEEK */}
        <section className="w-full py-12 sm:py-16 bg-surface-container-low border-y border-surface-container-high/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="relative bg-surface-container-lowest rounded-3xl p-6 sm:p-10 shadow-sm border border-surface-container-high/60 flex flex-col items-center gap-4">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary-container/20 text-on-secondary-container text-xs font-bold">
                <MdMenuBook className="text-[16px]" />
                {isAmh ? verse.tagAm : verse.tagEn} • {isAmh ? verse.themeAm : verse.themeEn}
              </div>
              <div className="relative max-w-2xl mx-auto">
                <MdFormatQuote className="text-secondary/30 text-[42px] select-none block mb-1 mx-auto" />
                <p className="font-editorial-quote text-lg sm:text-2xl text-on-surface italic leading-relaxed">
                  {isAmh ? verse.verseAm : verse.verseEn}
                </p>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-secondary mt-3">
                  — {isAmh ? verse.referenceAm : verse.referenceEn}
                </p>
              </div>

              {/* Devotional Reflection */}
              {(verse.reflectionEn || verse.reflectionAm) && (
                <div className="max-w-xl mx-auto p-4 rounded-2xl bg-surface-container-low border border-surface-container-high/60 text-xs text-on-surface-variant leading-relaxed text-left">
                  <span className="font-bold text-on-surface block mb-1">
                    {isAmh ? verse.reflectionTitleAm : verse.reflectionTitleEn}
                  </span>
                  <p>{isAmh ? verse.reflectionAm : verse.reflectionEn}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-semibold">
                <Link
                  href="/bible-prayer"
                  className="inline-flex items-center gap-1.5 text-on-surface hover:text-secondary transition-colors"
                >
                  <MdMenuBook className="text-[16px]" />
                  {isAmh ? "የመጽሐፍ ቅዱስ ጥናቶችን ይመልከቱ" : "Explore Study Notes"}
                </Link>
                <span className="text-outline-variant">•</span>
                <Link
                  href="/bible-prayer"
                  className="inline-flex items-center gap-1.5 text-on-surface hover:text-secondary transition-colors"
                >
                  <MdFavorite className="text-[16px]" />
                  {isAmh ? "የጸሎት ጥያቄ ያስገቡ" : "Submit Prayer Request"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WEEKLY GATHERINGS & EVENTS */}
        <section className="w-full py-14 sm:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                  {isAmh ? gatherings.tagAm : gatherings.tagEn}
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface tracking-tight">
                  {isAmh ? gatherings.titleAm : gatherings.titleEn}
                </h2>
                <p className="text-sm text-on-surface-variant mt-1">
                  {isAmh ? gatherings.subtitleAm : gatherings.subtitleEn}
                </p>
              </div>
              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:underline"
              >
                {isAmh ? "ሙሉ ካሌንደር" : "Full Calendar"}
                <MdArrowForward className="text-[18px]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {gatherings.gatherings && gatherings.gatherings.length > 0 ? (
                gatherings.gatherings.map((g, idx) => {
                  const sampleImages = [
                    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
                  ];
                  const img = g.image || sampleImages[idx % sampleImages.length];

                  return (
                    <div
                      key={g.id || idx}
                      className="flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow border border-surface-container-high/60 group"
                    >
                      <div className="relative h-48 bg-surface-container overflow-hidden">
                        <img
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          alt={isAmh ? g.titleAm : g.titleEn}
                          src={img}
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80";
                          }}
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-secondary">
                            {isAmh ? "የህብረት ፕሮግራም" : "Weekly Gathering"}
                          </span>
                          <h3 className="text-lg font-bold text-on-surface">
                            {isAmh ? g.titleAm : g.titleEn}
                          </h3>
                          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                            {isAmh ? g.descAm : g.descEn}
                          </p>
                          <div className="flex flex-col gap-1 pt-2 text-xs text-on-surface-variant">
                            <span className="flex items-center gap-1.5">
                              <MdSchedule className="text-[16px] text-secondary" />
                              {isAmh ? g.dayTimeAm : g.dayTimeEn}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MdLocationOn className="text-[16px] text-secondary" />
                              {isAmh ? g.locationAm : g.locationEn}
                            </span>
                          </div>
                        </div>
                        <Link
                          href="/events"
                          className="w-full py-2 rounded-xl bg-surface-container text-center text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors"
                        >
                          {isAmh ? "ተጨማሪ ይመልከቱ" : "View Event Details"}
                        </Link>
                      </div>
                    </div>
                  );
                })
              ) : liveEvents.length > 0 ? (
                liveEvents.slice(0, 3).map((event, idx) => {
                  const sampleImages = [
                    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
                  ];
                  const img = event.image || sampleImages[idx % sampleImages.length];

                  return (
                    <div
                      key={event.id}
                      className="flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow border border-surface-container-high/60 group"
                    >
                      <div className="relative h-48 bg-surface-container overflow-hidden">
                        <img
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          alt={isAmh ? event.titleAm || event.title : event.title}
                          src={img}
                        />
                        <div className="absolute top-3 left-3 bg-primary text-on-primary px-3 py-1.5 rounded-xl text-center shadow-md">
                          <span className="block uppercase font-bold text-[10px] text-secondary-fixed">
                            {event.category || "EVENT"}
                          </span>
                          <span className="block text-sm font-black leading-none">
                            {event.dateStr || event.date || "Upcoming"}
                          </span>
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-secondary">
                            {event.category || (isAmh ? "የህብረት ፕሮግራም" : "Weekly Gathering")}
                          </span>
                          <h3 className="text-lg font-bold text-on-surface">
                            {isAmh ? event.titleAm || event.title : event.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                            {isAmh ? event.descriptionAm || event.description : event.description}
                          </p>
                          <div className="flex flex-col gap-1 pt-2 text-xs text-on-surface-variant">
                            {event.time && (
                              <span className="flex items-center gap-1.5">
                                <MdSchedule className="text-[16px] text-secondary" />
                                {event.time}
                              </span>
                            )}
                            <span className="flex items-center gap-1.5">
                              <MdLocationOn className="text-[16px] text-secondary" />
                              {event.location || (isAmh ? "የአክሽን ማዕከላዊ አዳራሽ" : "Main Campus")}
                            </span>
                          </div>
                        </div>
                        <Link
                          href="/events"
                          className="w-full py-2 rounded-xl bg-surface-container text-center text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors"
                        >
                          {isAmh ? "ተጨማሪ ይመልከቱ" : "View Event Details"}
                        </Link>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-span-full p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 text-center">
                  <p className="text-xs text-on-surface-variant">
                    {isAmh ? "በቅርቡ የሚካሄዱ ፕሮግራሞች ይለጠፋሉ።" : "New fellowship gatherings and events will be posted soon."}
                  </p>
                  <Link
                    href="/events"
                    className="inline-block mt-3 px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container"
                  >
                    {isAmh ? "ሁሉንም መርሐግብራት ይመልከቱ" : "Check Event Calendar"}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. LATEST ANNOUNCEMENTS */}
        <section className="w-full py-12 sm:py-16 bg-surface-container-low border-t border-surface-container-high/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                  {isAmh ? "ዜና እና ማስታወቂያዎች" : "News & Updates"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-on-surface">
                  {isAmh ? "የቅርብ ጊዜ ማስታወቂያዎች" : "Latest Announcements"}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {liveAnnouncements.length > 0 ? (
                liveAnnouncements.slice(0, 3).map((ann) => (
                  <div
                    key={ann.id}
                    className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container-high/50 flex flex-col justify-between"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs text-on-surface-variant">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-medium ${
                            ann.priority === "high"
                              ? "bg-rose-500/10 text-rose-600"
                              : "bg-surface-container text-on-surface"
                          }`}
                        >
                          {ann.priority === "high"
                            ? isAmh
                              ? "አስቸኳይ"
                              : "Priority"
                            : isAmh
                            ? "ማስታወቂያ"
                            : "Bulletin"}
                        </span>
                        <span>{ann.date || "Recent"}</span>
                      </div>
                      <h3 className="text-base font-bold text-on-surface mt-1">
                        {isAmh ? ann.titleAm || ann.titleEn : ann.titleEn}
                      </h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-4">
                        {isAmh ? ann.bodyAm || ann.bodyEn : ann.bodyEn}
                      </p>
                    </div>
                    <Link
                      href="/events"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:underline pt-4"
                    >
                      {isAmh ? "ተጨማሪ አንብብ" : "Read More"}
                      <MdArrowForward className="text-[16px]" />
                    </Link>
                  </div>
                ))
              ) : (
                <div className="col-span-full p-8 rounded-2xl bg-surface-container-lowest border border-surface-container-high/50 text-center">
                  <MdCampaign className="text-[32px] text-secondary mx-auto mb-2 opacity-60" />
                  <p className="text-xs text-on-surface-variant">
                    {isAmh
                      ? "በአሁኑ ሰዓት ንቁ ማስታወቂያ የለም። አዳዲስ ዜናዎች ሲኖሩ እዚህ ይለጠፋሉ።"
                      : "No active announcements right now. Check back soon for fellowship updates!"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 6. PILLARS OF LIFE */}
        <section className="w-full py-14 sm:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                Pillars of Life
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface tracking-tight mt-1">
                Fellowship Highlights
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-2">
                Discover how ACT Christian Fellowship nurtures your heart, mind, and hands
                throughout your college career.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs hover:shadow-md transition-all border border-surface-container-high/50 flex flex-col gap-3 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-surface-container group-hover:bg-primary group-hover:text-on-primary flex items-center justify-center text-primary transition-colors">
                      <Icon className="text-[26px]" />
                    </div>
                    <h3 className="text-lg font-bold text-on-surface">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. GALLERY PREVIEW */}
        <section className="w-full py-12 sm:py-16 bg-surface-container-low border-t border-surface-container-high/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                  Memories &amp; Moments
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-on-surface">
                  Campus Life in Motion
                </h2>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:underline"
              >
                View Full Gallery →
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  alt: "Students walking across autumn quad",
                  img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
                },
                {
                  alt: "Evening campfire worship singing",
                  img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80",
                },
                {
                  alt: "Bible study with notebooks",
                  img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80",
                },
                {
                  alt: "Fellowship outreach meal serving",
                  img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden shadow-xs h-56 bg-surface-container border border-surface-container-high/50 group"
                >
                  <img
                    alt={item.alt}
                    src={item.img}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. JOIN CTA BANNER */}
        <section className="w-full py-16 bg-[#121a2d] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
              <MdFavorite className="text-[30px]" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white max-w-2xl">
              {isAmh ? cta.headlineAm : cta.headlineEn}
            </h2>
            <p className="text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
              {isAmh ? cta.descriptionAm : cta.descriptionEn}
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href="/join-apply"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary/90 transition-all shadow-md"
              >
                {isAmh ? cta.applyButtonTextAm : cta.applyButtonTextEn}
              </Link>
              <a
                href={cta.telegramUrl || "https://t.me/ACT_FELLOW"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-all border border-white/20"
              >
                <MdSend className="text-[18px]" />
                {isAmh ? cta.telegramButtonTextAm : cta.telegramButtonTextEn}
              </a>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
