"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/PublicLayout";

const galleryItems = [
  {
    title: "Candlelit Acoustic Praise Night",
    category: "Worship Nights",
    location: "Campus Central Chapel",
    date: "Fall Semester",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Annual Mountain Retreat Sunrise Prayer",
    category: "Retreats",
    location: "Mountain Pines Center",
    date: "November",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Freshman Welcome Quad BBQ",
    category: "Campus Life",
    location: "Central Campus Lawn",
    date: "Orientation Week",
    image: "/images/students_gathered.png",
  },
  {
    title: "City Shelter Soup Kitchen Volunteer Day",
    category: "Outreach",
    location: "Downtown Hope Center",
    date: "Bi-Weekly Saturday",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Dorm Lounge Interactive Bible Study",
    category: "Campus Life",
    location: "West Quad Residence",
    date: "Wednesday Nights",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "End-of-Year Testimonies & Agape Feast",
    category: "Worship Nights",
    location: "Dining Hall Annex",
    date: "May Celebration",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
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
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Worship Nights", "Retreats", "Outreach", "Campus Life"];

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <PublicLayout>
      <div className="flex flex-col w-full">
        {/* Section 1: Hero Banner */}
        <section className="relative w-full overflow-hidden bg-primary-container text-on-primary py-16 sm:py-24">
          <div className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity" style={{ backgroundImage: "url('/images/students_worship.png')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-b from-primary-container/90 via-primary-container/80 to-primary-container"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary/20 backdrop-blur-md text-secondary-fixed text-xs font-bold uppercase tracking-wider mb-4 border border-secondary/30">
              <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
              Our Story &amp; Campus Heartbeat
            </div>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl">
              Rooted in Faith, <span className="text-secondary-fixed">United in Fellowship</span>
            </h1>
            
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-primary-fixed-dim leading-relaxed">
              Discover the heart, vision, and people behind ACT Christian Fellowship across ACT-affiliated
              universities. Walking alongside students into authentic faith, intellectual depth, and lifelong community.
            </p>

            {/* Quick Metrics Strip */}
            <div className="mt-10 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <span className="text-3xl sm:text-4xl font-black text-secondary-fixed">14+</span>
                <span className="text-xs uppercase tracking-wider text-primary-fixed-dim mt-1 font-semibold">Campus Chapters</span>
              </div>
              <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <span className="text-3xl sm:text-4xl font-black text-secondary-fixed">1,200+</span>
                <span className="text-xs uppercase tracking-wider text-primary-fixed-dim mt-1 font-semibold">Active Students</span>
              </div>
              <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <span className="text-3xl sm:text-4xl font-black text-secondary-fixed">48</span>
                <span className="text-xs uppercase tracking-wider text-primary-fixed-dim mt-1 font-semibold">Weekly Dorm Studies</span>
              </div>
              <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <span className="text-3xl sm:text-4xl font-black text-secondary-fixed">24/7</span>
                <span className="text-xs uppercase tracking-wider text-primary-fixed-dim mt-1 font-semibold">Prayer Coverage</span>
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
                <span className="text-xs uppercase tracking-widest text-secondary font-bold">The Collegiate Calling</span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
                  A Living Faith in the Academic Hallway
                </h2>
                <p className="mt-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  University life is one of the most formative crossroads of human adulthood. Here,
                  ideas are weighed, values tested, and vocations ignited. ACT Christian Fellowship was
                  founded to ensure no student journeys through their degree alone or without the grounding grace of the Gospel.
                </p>
                <p className="mt-3 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  From lecture halls to collegiate chapels, dorm lounges to campus lawns, we gather as an
                  intercollegiate family devoted to discovering what it looks like to follow Jesus with our minds,
                  hearts, and practical careers.
                </p>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-surface-container-lowest border-l-4 border-secondary shadow-xs flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-[26px] shrink-0 mt-0.5">menu_book</span>
                <div>
                  <p className="font-editorial-quote text-sm sm:text-base italic text-on-surface">
                    “Let no one despise your youth, but set the believers an example in speech, in conduct, in love, in faith, in purity.”
                  </p>
                  <span className="block mt-1 text-xs text-secondary font-bold">1 Timothy 4:12</span>
                </div>
              </div>
            </div>

            {/* Mission & Vision Dual Cards */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Mission Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-surface-container border border-surface-container-high/60 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-on-secondary mb-4 shadow-sm">
                  <span className="material-symbols-outlined text-[24px]">flag</span>
                </div>
                <span className="text-xs uppercase tracking-widest text-secondary font-bold">Our Mission</span>
                <h3 className="mt-1 text-xl sm:text-2xl font-bold text-on-surface">Proclaim, Disciple, &amp; Equip</h3>
                <p className="mt-2 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  “To proclaim the Gospel of Jesus Christ across every collegiate department, disciple university students into spiritual maturity, and equip Christ-centered leaders for ethical leadership in society.”
                </p>
              </div>

              {/* Vision Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-primary-container flex items-center justify-center text-on-primary mb-4 shadow-sm">
                  <span className="material-symbols-outlined text-[24px]">visibility</span>
                </div>
                <span className="text-xs uppercase tracking-widest text-secondary font-bold">Our Vision</span>
                <h3 className="mt-1 text-xl sm:text-2xl font-bold text-on-surface">Awakening Across Universities</h3>
                <p className="mt-2 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  “A generation of collegiate men and women radically surrendered to Christ, marked by genuine love, intellectual excellence, and compassionate justice on every ACT campus.”
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Four Pillars */}
        <section className="w-full py-16 bg-surface-container-low border-y border-surface-container-high/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">Foundational Commitments</span>
              <h2 className="text-2xl sm:text-4xl font-bold text-on-surface tracking-tight mt-1">Our Four Cornerstones</h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-2">Guiding every retreat, small group, and campus outreach effort.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: "01",
                  title: "Discipleship & Truth",
                  desc: "Rooted deeply in the Word of God, moving beyond superficial religion into substantive biblical worldview understanding.",
                  icon: "menu_book",
                },
                {
                  num: "02",
                  title: "Authentic Family",
                  desc: "A safe, vulnerable space where students share struggles, rejoice in victories, and carry one another through finals and life.",
                  icon: "diversity_1",
                },
                {
                  num: "03",
                  title: "Compassionate Witness",
                  desc: "Demonstrating the radical love of Jesus practically through campus service, campus food pantries, and genuine hospitality.",
                  icon: "volunteer_activism",
                },
                {
                  num: "04",
                  title: "Marketplace Calling",
                  desc: "Empowering students in engineering, medicine, humanities, and business to glorify God in their future professions.",
                  icon: "workspace_premium",
                },
              ].map((pillar) => (
                <div key={pillar.num} className="bg-surface-container-lowest p-6 rounded-3xl shadow-xs border border-surface-container-high/50 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-black text-secondary tracking-widest">{pillar.num}</span>
                      <span className="material-symbols-outlined text-[24px] text-on-surface-variant">{pillar.icon}</span>
                    </div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Leadership Team */}
        <section className="w-full py-16 sm:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">Pastoral &amp; Student Leaders</span>
              <h2 className="text-2xl sm:text-4xl font-bold text-on-surface tracking-tight mt-1">Servant Leadership Team</h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-2">
                Dedicated chaplains, mentors, and collegiate coordinators walking with our campus communities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {leaders.map((leader) => (
                <div key={leader.name} className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/50 shadow-xs flex flex-col items-center text-center group hover:shadow-md transition-shadow">
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-secondary/30 group-hover:scale-105 transition-transform">
                    <img src={leader.avatar} alt={leader.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-on-surface">{leader.name}</h3>
                  <span className="text-xs font-semibold text-secondary mt-0.5">{leader.role}</span>
                  <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">{leader.bio}</p>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, idx) => (
                <div key={idx} className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all border border-surface-container-high/50 group flex flex-col">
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
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[16px] text-secondary">location_on</span>
                          {item.location}
                        </span>
                        <span>•</span>
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
