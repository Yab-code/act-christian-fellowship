"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import PublicLayout from "@/components/PublicLayout";

interface EventItem {
  id: string;
  title: string;
  category: "upcoming" | "weekly" | "retreats" | "past";
  campus: "north" | "downtown" | "west" | "all";
  campusLabel: string;
  dateStr: string;
  month: string;
  day: string;
  time: string;
  location: string;
  description: string;
  image: string;
  speaker?: string;
  badge?: string;
}

const mockEvents: EventItem[] = [
  {
    id: "1",
    title: "Campus Worship Night & Student Faith Stories",
    category: "upcoming",
    campus: "north",
    campusLabel: "North Campus",
    dateStr: "Friday, Oct 17, 2025",
    month: "OCT",
    day: "17",
    time: "7:00 PM – 9:00 PM",
    location: "ACT Central Chapel, Room 204",
    description: "An unhurried evening of acoustic student worship, candlelit prayer, and 3 open-mic collegiate testimonies.",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    badge: "Worship",
  },
  {
    id: "2",
    title: "Midterm Study Lounge & Free Artisan Coffee",
    category: "upcoming",
    campus: "downtown",
    campusLabel: "Downtown Campus",
    dateStr: "Tuesday, Oct 21, 2025",
    month: "OCT",
    day: "21",
    time: "2:00 PM – 8:00 PM",
    location: "Student Commons Hall B",
    description: "Quiet study zones, high-speed WiFi, free espresso bar, and 10-minute prayer pauses at the top of every hour.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
    badge: "Study",
  },
  {
    id: "3",
    title: "Underclassmen Welcome Banquet & Game Night",
    category: "upcoming",
    campus: "west",
    campusLabel: "West Science Center",
    dateStr: "Saturday, Oct 25, 2025",
    month: "OCT",
    day: "25",
    time: "6:00 PM – 8:30 PM",
    location: "Fellowship Dining Lounge",
    description: "Free catered dinner for first & second year students. Meet upperclassmen mentors, find cell groups, win prizes!",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
    badge: "Community",
  },
  {
    id: "4",
    title: "Tuesday Dorm Hall Bible Fellowship",
    category: "weekly",
    campus: "north",
    campusLabel: "North Campus",
    dateStr: "Every Tuesday",
    month: "TUE",
    day: "WKY",
    time: "8:00 PM – 9:15 PM",
    location: "Oak Hall 3rd Floor Lounge",
    description: "Verse-by-verse walk through the Gospel of John, honest conversation, tea and homemade baked goods.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    badge: "Weekly Cell",
  },
  {
    id: "5",
    title: "Friday Inter-Campus Prayer Quad Circle",
    category: "weekly",
    campus: "downtown",
    campusLabel: "Downtown Campus",
    dateStr: "Every Friday Morning",
    month: "FRI",
    day: "WKY",
    time: "7:30 AM – 8:15 AM",
    location: "University Clock Tower Lawn",
    description: "Starting the day with gratitude, lifting up faculty professors, campus exams, and revival across universities.",
    image: "/images/students_gathered.png",
    badge: "Prayer Walk",
  },
  {
    id: "6",
    title: "Annual Fall Campus Awakening Retreat 2025",
    category: "retreats",
    campus: "all",
    campusLabel: "All ACT Campuses",
    dateStr: "Nov 14 – Nov 16, 2025",
    month: "NOV",
    day: "14",
    time: "All Weekend",
    location: "Mountain Pines Conference Center",
    description: "3 days unplugged in the mountains with over 200 college peers. Fireside devotionals, hiking, and deep spiritual renewal.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    badge: "Flagship",
    speaker: "Dr. Mark Wilson",
  },
  {
    id: "7",
    title: "Spring Break Compassion Mission Week",
    category: "retreats",
    campus: "all",
    campusLabel: "All ACT Campuses",
    dateStr: "March 24 – 28, 2025",
    month: "MAR",
    day: "24",
    time: "Spring Break",
    location: "City Regional Centers",
    description: "Alternative spring break serving underprivileged communities, rebuilding neighborhood spaces, and tutoring kids.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    badge: "Outreach",
  },
  {
    id: "8",
    title: "Senior Baccalaureate & Blessing Service",
    category: "past",
    campus: "north",
    campusLabel: "North Campus",
    dateStr: "May 2024",
    month: "MAY",
    day: "24",
    time: "Concluded",
    location: "Campus Main Auditorium",
    description: "Commemorating our graduating seniors entering careers in medicine, tech, education, and public service.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    badge: "Archived",
  },
];

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedCampus, setSelectedCampus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [rsvpEvent, setRsvpEvent] = useState<EventItem | null>(null);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const filteredEvents = useMemo(() => {
    return mockEvents.filter((event) => {
      // Filter tab
      if (activeFilter !== "all" && event.category !== activeFilter) {
        return false;
      }
      // Campus filter
      if (selectedCampus !== "all" && event.campus !== "all" && event.campus !== selectedCampus) {
        return false;
      }
      // Search
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesTitle = event.title.toLowerCase().includes(q);
        const matchesDesc = event.description.toLowerCase().includes(q);
        const matchesLoc = event.location.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesLoc) {
          return false;
        }
      }
      return true;
    });
  }, [activeFilter, selectedCampus, searchQuery]);

  return (
    <PublicLayout>
      <div className="flex flex-col w-full">
        {/* Page Header */}
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface-container-low via-surface to-surface py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container text-on-surface text-xs uppercase tracking-wider font-bold mb-3">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  Campus Community Calendar
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight">
                  Events &amp; Campus Announcements
                </h1>
                <p className="text-base sm:text-lg text-on-surface-variant mt-2 leading-relaxed">
                  Stay updated with our gatherings, worship nights, study circles, and retreat news across all affiliated universities.
                </p>
              </div>

              {/* Quick Stats Bento Strip */}
              <div className="flex items-center gap-2.5 bg-surface-container-lowest p-2 rounded-2xl shadow-xs border border-surface-container-high/60 self-start md:self-auto">
                <div className="px-4 py-2 rounded-xl bg-surface-container-low flex flex-col items-center">
                  <span className="text-xl font-black text-on-surface">14</span>
                  <span className="text-[11px] text-on-surface-variant font-medium">Events Left</span>
                </div>
                <div className="px-4 py-2 rounded-xl bg-surface-container-low flex flex-col items-center">
                  <span className="text-xl font-black text-secondary">3</span>
                  <span className="text-[11px] text-on-surface-variant font-medium">Campuses</span>
                </div>
                <a
                  className="px-4 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold flex items-center gap-1.5 hover:bg-primary-container transition-all shadow-xs"
                  href="https://t.me/ACT_FELLOW"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="material-symbols-outlined text-[16px]">notifications_active</span>
                  Subscribe
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Search Toolbar */}
        <section className="w-full bg-surface sticky top-20 z-30 shadow-xs border-y border-surface-container-high/60 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 bg-surface-container-lowest p-2 rounded-2xl border border-surface-container-high/50">
              {/* Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
                {[
                  { id: "all", label: "All Events" },
                  { id: "upcoming", label: "Upcoming" },
                  { id: "weekly", label: "Weekly Gatherings" },
                  { id: "retreats", label: "Conferences & Retreats" },
                  { id: "past", label: "Past Events" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      activeFilter === tab.id
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Campus Selector + Search */}
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative w-full sm:w-auto">
                  <select
                    value={selectedCampus}
                    onChange={(e) => setSelectedCampus(e.target.value)}
                    aria-label="Select Campus"
                    className="w-full sm:w-48 h-10 pl-3.5 pr-8 bg-surface-container-low text-on-surface text-xs font-semibold rounded-xl focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer border border-surface-container-high/50"
                  >
                    <option value="all">All ACT Campuses</option>
                    <option value="north">North Campus</option>
                    <option value="downtown">Downtown Campus</option>
                    <option value="west">West Science Center</option>
                  </select>
                </div>

                <div className="relative w-full sm:w-60">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
                    search
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search events..."
                    className="w-full h-10 pl-9 pr-3 bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/70 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-primary border border-surface-container-high/50"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Flagship Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] text-white shadow-xl border border-surface-container-high/40">
            <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80')" }}></div>
            <div className="relative z-10 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-secondary text-on-secondary text-xs font-bold uppercase tracking-wider">
                    Featured Flagship Retreat
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">pin_drop</span>
                    Mountain Pines Conference Center
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
                  Annual Fall Campus Awakening Retreat 2025
                </h2>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-xl">
                  A 3-day deep dive away from campus noise. Join over 200 college students for unhurried worship,
                  collegiate revival sessions, outdoor fellowship, and practical life-after-degree panels.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-200 mt-4">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-secondary-fixed text-[18px]">calendar_month</span>
                    <span>Friday Nov 14 – Sunday Nov 16</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-secondary-fixed text-[18px]">record_voice_over</span>
                    <span>Guest Speaker: <strong>Dr. Mark Wilson</strong></span>
                  </div>
                </div>
              </div>

              {/* Countdown & Register Box */}
              <div className="w-full lg:w-auto shrink-0 bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 flex flex-col sm:flex-row lg:flex-col items-center gap-4 text-center">
                <div>
                  <span className="text-xs uppercase tracking-wider text-secondary-fixed font-bold block mb-1">
                    Registration Closing Soon
                  </span>
                  <div className="flex items-center gap-2 justify-center font-bold text-xl">
                    <div className="bg-black/30 px-3 py-1 rounded-lg">48<span className="block text-[9px] uppercase text-gray-300 font-normal">Days</span></div>
                    <span>:</span>
                    <div className="bg-black/30 px-3 py-1 rounded-lg">14<span className="block text-[9px] uppercase text-gray-300 font-normal">Hours</span></div>
                    <span>:</span>
                    <div className="bg-black/30 px-3 py-1 rounded-lg">22<span className="block text-[9px] uppercase text-gray-300 font-normal">Mins</span></div>
                  </div>
                </div>
                <Link
                  href="/join-apply"
                  className="w-full py-2.5 px-6 rounded-full bg-secondary hover:bg-secondary-container text-on-secondary hover:text-on-secondary-container font-bold text-xs transition-all shadow-md"
                >
                  Reserve Your Spot ($45 Early Bird)
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Events Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl sm:text-2xl font-bold text-on-surface">
              Showing {filteredEvents.length} Event{filteredEvents.length !== 1 ? "s" : ""}
            </h3>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="text-center py-16 bg-surface-container-lowest rounded-3xl border border-surface-container-high/60 p-8">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">
                event_busy
              </span>
              <p className="text-base font-semibold text-on-surface">No events found matching your criteria</p>
              <p className="text-xs text-on-surface-variant mt-1">Try resetting the filter tabs or search query</p>
              <button
                onClick={() => {
                  setActiveFilter("all");
                  setSelectedCampus("all");
                  setSearchQuery("");
                }}
                className="mt-4 px-4 py-2 rounded-full bg-surface-container text-xs font-semibold text-on-surface hover:bg-surface-container-high"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all border border-surface-container-high/60 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden bg-surface-container">
                      <img
                        src={evt.image}
                        alt={evt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-primary text-on-primary px-3 py-1.5 rounded-xl text-center shadow-md">
                        <span className="block uppercase font-bold text-[10px] text-secondary-fixed">
                          {evt.month}
                        </span>
                        <span className="block text-base font-black leading-none">
                          {evt.day}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 bg-surface-container-lowest/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] font-bold text-on-surface">
                        {evt.campusLabel}
                      </div>
                    </div>

                    <div className="p-5 flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        {evt.badge && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
                            {evt.badge}
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-on-surface group-hover:text-secondary transition-colors">
                        {evt.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                        {evt.description}
                      </p>
                      <div className="pt-2 flex flex-col gap-1 text-xs text-on-surface-variant">
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[16px] text-secondary">
                            schedule
                          </span>
                          <span>{evt.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[16px] text-secondary">
                            location_on
                          </span>
                          <span className="truncate">{evt.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => {
                        setRsvpEvent(evt);
                        setRsvpSubmitted(false);
                      }}
                      className="w-full py-2 rounded-xl bg-surface-container text-center text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      View &amp; RSVP
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Modal RSVP Dialog */}
        {rsvpEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-surface-container-high shadow-2xl relative">
              <button
                onClick={() => setRsvpEvent(null)}
                aria-label="Close dialog"
                className="absolute top-4 right-4 p-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>

              {!rsvpSubmitted ? (
                <div className="flex flex-col gap-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold w-fit">
                    <span className="material-symbols-outlined text-[16px]">event</span>
                    Event RSVP
                  </div>
                  <h3 className="text-xl font-bold text-on-surface">{rsvpEvent.title}</h3>
                  <div className="text-xs text-on-surface-variant space-y-1">
                    <p className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-secondary">calendar_today</span>
                      {rsvpEvent.dateStr} • {rsvpEvent.time}
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-secondary">place</span>
                      {rsvpEvent.location}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {rsvpEvent.description}
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setRsvpSubmitted(true);
                    }}
                    className="space-y-3 pt-2"
                  >
                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Maya Tesfaye"
                        className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">Telegram or Phone</label>
                      <input
                        type="text"
                        required
                        placeholder="@username or +251 9..."
                        className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setRsvpEvent(null)}
                        className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container shadow-xs"
                      >
                        Confirm Attendance
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="flex flex-col items-center text-center py-4 gap-3">
                  <div className="w-12 h-12 rounded-full bg-on-tertiary-container/20 text-on-tertiary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[28px]">check_circle</span>
                  </div>
                  <h4 className="text-lg font-bold text-on-surface">You&apos;re Confirmed!</h4>
                  <p className="text-xs text-on-surface-variant max-w-sm">
                    We look forward to seeing you at <strong>{rsvpEvent.title}</strong>. We sent event reminders to your provided contact.
                  </p>
                  <button
                    onClick={() => setRsvpEvent(null)}
                    className="mt-3 px-5 py-2 rounded-full bg-surface-container text-xs font-semibold text-on-surface hover:bg-surface-container-high"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
