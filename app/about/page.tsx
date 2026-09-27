"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import {
  MdLocalFireDepartment,
  MdMenuBook,
  MdFlag,
  MdVisibility,
  MdDiversity1,
  MdVolunteerActivism,
  MdWorkspacePremium,
  MdLocationOn,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useCMS } from "@/lib/context/CMSContext";
import { subscribeGalleryItems, type GalleryItem } from "@/lib/gallery";
import { MdOutlinePhotoLibrary } from "react-icons/md";
import type { IconType } from "react-icons";

interface CornerStone {
  num: string;
  title: string;
  desc: string;
  icon: IconType;
}

const cornerstones: CornerStone[] = [
  {
    num: "01",
    title: "Discipleship & Truth",
    desc: "Rooted deeply in the Word of God, moving beyond superficial religion into substantive biblical worldview understanding.",
    icon: MdMenuBook,
  },
  {
    num: "02",
    title: "Authentic Family",
    desc: "A safe, vulnerable space where students share struggles, rejoice in victories, and carry one another through finals and life.",
    icon: MdDiversity1,
  },
  {
    num: "03",
    title: "Compassionate Witness",
    desc: "Demonstrating the radical love of Jesus practically through campus service, campus food pantries, and genuine hospitality.",
    icon: MdVolunteerActivism,
  },
  {
    num: "04",
    title: "Marketplace Calling",
    desc: "Empowering students in engineering, medicine, humanities, and business to glorify God in their future professions.",
    icon: MdWorkspacePremium,
  },
];


const leaders = [
  {
    name: "Rev. Dr. Emmanuel Vance",
    role: "Super Administrator & Senior Chaplain",
    bio: "Over 18 years serving college campus ministries, mentoring student leaders, and teaching collegiate theology.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Pastor Daniel K.",
    role: "Executive Fellowship Director",
    bio: "Passionate about pastoral care, cross-campus discipleship cohorts, and equipping graduates for kingdom vocations.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Sister Bethany M.",
    role: "Worship & Creative Arts Lead",
    bio: "Directs campus music teams, organizes acoustic praise gatherings, and mentors emerging worship leaders.",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Marcus Wright",
    role: "Student President • CS '25",
    bio: "Leads weekly campus outreach initiatives, coordinates dorm study circles, and liaises with university faculties.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
];

export default function AboutPage() {
  const { language } = useLanguage();
  const isAmh = language === "am";
  const { getSectionData } = useCMS();

  const hero = getSectionData("about_hero");
  const story = getSectionData("about_story");
  const pillarsData = getSectionData("about_pillars");
  const leadershipData = getSectionData("about_leadership");

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [galleryList, setGalleryList] = useState<GalleryItem[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(true);

  React.useEffect(() => {
    const unsub = subscribeGalleryItems((items) => {
      setGalleryList(items);
      setLoadingGallery(false);
    });
    return () => unsub();
  }, []);

  const categories = ["All", "Worship Nights", "Retreats", "Outreach", "Campus Life"];

  const filteredItems =
    selectedCategory === "All"
      ? galleryList
      : galleryList.filter((item) => item.category === selectedCategory);

  return (
    <PublicLayout>
      <div className="flex flex-col w-full">
        {/* Section 1: Hero Banner */}
        <section className="relative w-full overflow-hidden bg-primary-container text-on-primary py-16 sm:py-24">
          <div className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity" style={{ backgroundImage: "url('/images/students_worship.png')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-b from-primary-container/90 via-primary-container/80 to-primary-container"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary/20 backdrop-blur-md text-secondary-fixed text-xs font-bold uppercase tracking-wider mb-4 border border-secondary/30">
              <MdLocalFireDepartment className="text-[16px]" />
              {isAmh ? hero.tagAm : hero.tagEn}
            </div>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl">
              {isAmh ? hero.headlineAm : hero.headlineEn}
            </h1>
            
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-primary-fixed-dim leading-relaxed">
              {isAmh ? hero.subtitleAm : hero.subtitleEn}
            </p>

            {/* Quick Metrics Strip */}
            <div className="mt-10 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <span className="text-3xl sm:text-4xl font-black text-secondary-fixed">{hero.stat1Num}</span>
                <span className="text-xs uppercase tracking-wider text-primary-fixed-dim mt-1 font-semibold">
                  {isAmh ? hero.stat1LabelAm : hero.stat1LabelEn}
                </span>
              </div>
              <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <span className="text-3xl sm:text-4xl font-black text-secondary-fixed">{hero.stat2Num}</span>
                <span className="text-xs uppercase tracking-wider text-primary-fixed-dim mt-1 font-semibold">
                  {isAmh ? hero.stat2LabelAm : hero.stat2LabelEn}
                </span>
              </div>
              <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <span className="text-3xl sm:text-4xl font-black text-secondary-fixed">{hero.stat3Num}</span>
                <span className="text-xs uppercase tracking-wider text-primary-fixed-dim mt-1 font-semibold">
                  {isAmh ? hero.stat3LabelAm : hero.stat3LabelEn}
                </span>
              </div>
              <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <span className="text-3xl sm:text-4xl font-black text-secondary-fixed">{hero.stat4Num}</span>
                <span className="text-xs uppercase tracking-wider text-primary-fixed-dim mt-1 font-semibold">
                  {isAmh ? hero.stat4LabelAm : hero.stat4LabelEn}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Mission, Vision, and Calling */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Big Editorial Intro */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-surface-container-low border border-surface-container-high/60 shadow-xs">
              <div>
                <span className="text-xs uppercase tracking-widest text-secondary font-bold">
                  {isAmh ? story.tagAm : story.tagEn}
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
                  {isAmh ? story.titleAm : story.titleEn}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {isAmh ? story.paragraph1Am : story.paragraph1En}
                </p>
                <p className="mt-3 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {isAmh ? story.paragraph2Am : story.paragraph2En}
                </p>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-surface-container-lowest border-l-4 border-secondary shadow-xs flex items-start gap-3">
                <MdMenuBook className="text-secondary text-[26px] shrink-0 mt-0.5" />
                <div>
                  <p className="font-editorial-quote text-sm sm:text-base italic text-on-surface">
                    “{isAmh ? story.calloutTextAm : story.calloutTextEn}”
                  </p>
                  <span className="block mt-1 text-xs text-secondary font-bold">
                    {isAmh ? story.calloutTitleAm : story.calloutTitleEn}
                  </span>
                </div>
              </div>
            </div>

            {/* Mission & Vision Dual Cards */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Mission Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-surface-container border border-surface-container-high/60 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-on-secondary mb-4 shadow-sm">
                  <MdFlag className="text-[24px]" />
                </div>
                <span className="text-xs uppercase tracking-widest text-secondary font-bold">
                  {isAmh ? "ተልዕኳችን" : "Our Mission"}
                </span>
                <h3 className="mt-1 text-xl sm:text-2xl font-bold text-on-surface">
                  {isAmh ? "ማወጅ፣ ደቀ መዝሙር ማድረግ እና ማስታጠቅ" : "Proclaim, Disciple, & Equip"}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {isAmh
                    ? "«በእያንዳንዱ የኮሌጅ ክፍል የኢየሱስ ክርስቶስን ወንጌል ማወጅ፣ የዩኒቨርሲቲ ተማሪዎችን ወደ መንፈሳዊ ብስለት ማሳደግ፣ እና በማህበረሰቡ ውስጥ በቅንነት የሚያገለግሉ ክርስቶስን ማዕከል ያደረጉ መሪዎችን ማስታጠቅ።»"
                    : "“To proclaim the Gospel of Jesus Christ across every collegiate department, disciple university students into spiritual maturity, and equip Christ-centered leaders for ethical leadership in society.”"}
                </p>
              </div>

              {/* Vision Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-primary-container flex items-center justify-center text-on-primary mb-4 shadow-sm">
                  <MdVisibility className="text-[24px]" />
                </div>
                <span className="text-xs uppercase tracking-widest text-secondary font-bold">
                  {isAmh ? "ራዕያችን" : "Our Vision"}
                </span>
                <h3 className="mt-1 text-xl sm:text-2xl font-bold text-on-surface">
                  {isAmh ? "በዩኒቨርሲቲዎች ውስጥ መነቃቃት" : "Awakening Across Universities"}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {isAmh
                    ? "«በእያንዳንዱ የ ACT ግቢ ውስጥ በእውነተኛ ፍቅር፣ በአእምሮ የላቀ ደረጃ እና በርህራሄ ፍትህ የተለዩ፣ ሙሉ በሙሉ ለክርስቶስ የተሰጡ የኮሌጅ ወጣቶች ትውልድ።»"
                    : "“A generation of collegiate men and women radically surrendered to Christ, marked by genuine love, intellectual excellence, and compassionate justice on every ACT campus.”"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Four Pillars */}
        <section className="w-full py-16 bg-surface-container-low border-y border-surface-container-high/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                {isAmh ? pillarsData.tagAm : pillarsData.tagEn}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-on-surface tracking-tight mt-1">
                {isAmh ? pillarsData.titleAm : pillarsData.titleEn}
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-2">
                {isAmh
                  ? "እያንዳንዱን ማፈግፈግ፣ አነስተኛ ቡድን እና የግቢ አገልግሎት የሚመሩ መሰረቶች።"
                  : "Guiding every retreat, small group, and campus outreach effort."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {(pillarsData.pillars && pillarsData.pillars.length > 0 ? pillarsData.pillars : cornerstones.map((c, i) => ({
                id: String(i + 1),
                num: c.num,
                titleEn: c.title,
                titleAm: c.title,
                descEn: c.desc,
                descAm: c.desc
              }))).map((pillar, idx) => {
                const pillarIcons = [MdMenuBook, MdDiversity1, MdVolunteerActivism, MdWorkspacePremium];
                const Icon = pillarIcons[idx % pillarIcons.length] || MdMenuBook;
                return (
                  <div key={pillar.id || idx} className="bg-surface-container-lowest p-6 rounded-3xl shadow-xs border border-surface-container-high/50 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-black text-secondary tracking-widest">{pillar.num || `0${idx + 1}`}</span>
                        <Icon className="text-[24px] text-on-surface-variant" />
                      </div>
                      <h3 className="text-lg font-bold text-on-surface mb-2">{isAmh ? pillar.titleAm : pillar.titleEn}</h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">{isAmh ? pillar.descAm : pillar.descEn}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Leadership Team */}
        <section className="w-full py-16 sm:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                {isAmh ? leadershipData.tagAm : leadershipData.tagEn}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-on-surface tracking-tight mt-1">
                {isAmh ? leadershipData.titleAm : leadershipData.titleEn}
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-2">
                {isAmh ? leadershipData.subtitleAm : leadershipData.subtitleEn}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(leadershipData.leaders && leadershipData.leaders.length > 0 ? leadershipData.leaders : leaders.map((l, i) => ({
                id: String(i + 1),
                name: l.name,
                roleEn: l.role,
                roleAm: l.role,
                bioEn: l.bio,
                bioAm: l.bio,
                avatar: l.avatar
              }))).map((leader, idx) => (
                <div key={leader.id || idx} className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/50 shadow-xs flex flex-col items-center text-center group hover:shadow-md transition-shadow">
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-secondary/30 group-hover:scale-105 transition-transform bg-surface-container flex items-center justify-center">
                    {leader.avatar ? (
                      <img src={leader.avatar} alt={leader.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl font-bold text-secondary">{leader.name.charAt(0)}</span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-on-surface">{leader.name}</h3>
                  <span className="text-xs font-semibold text-secondary mt-0.5">{isAmh ? leader.roleAm : leader.roleEn}</span>
                  <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">{isAmh ? leader.bioAm : leader.bioEn}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Photo Gallery Showcase */}
        <section className="w-full py-16 bg-surface-container-low border-t border-surface-container-high/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">Visual Archive</span>
                <h2 className="text-2xl sm:text-4xl font-bold text-on-surface tracking-tight mt-1">Campus Moments Gallery</h2>
                <p className="text-sm text-on-surface-variant mt-1">Snapshots of life, discipleship, and laughter across ACT universities.</p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      selectedCategory === cat
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Gallery Grid */}
            {loadingGallery ? (
              <div className="py-16 text-center text-sm text-on-surface-variant animate-pulse">
                Loading campus moments...
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="py-16 text-center bg-surface-container-lowest rounded-3xl border border-dashed border-surface-container-high/60 p-8 flex flex-col items-center">
                <MdOutlinePhotoLibrary className="text-4xl text-on-surface-variant/40 mb-3" />
                <h4 className="text-base font-bold text-on-surface">No moments uploaded yet</h4>
                <p className="text-xs text-on-surface-variant mt-1 max-w-sm">
                  Photos from fellowship gatherings, worship nights, and retreats will appear here once published.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <div key={item.id} className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all border border-surface-container-high/50 group flex flex-col">
                    <div className="relative h-60 overflow-hidden bg-surface-container">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-primary/80 backdrop-blur-md text-on-primary px-3 py-1 rounded-full text-xs font-semibold">
                        {item.category}
                      </div>
                    </div>
                    <div className="p-5 flex flex-col justify-between flex-1">
                      <div>
                        <h3 className="text-base font-bold text-on-surface">{item.title}</h3>
                        <div className="flex items-center gap-3 mt-2 text-xs text-on-surface-variant">
                          {item.location && (
                            <span className="flex items-center gap-1">
                              <MdLocationOn className="text-[16px] text-secondary" />
                              {item.location}
                            </span>
                          )}
                          {item.location && item.date && <span>•</span>}
                          {item.date && <span>{item.date}</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
