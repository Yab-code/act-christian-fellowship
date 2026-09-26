"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/PublicLayout";

interface Resource {
  id: string;
  title: string;
  category: string;
  badge: string;
  pages: string;
  image: string;
  desc: string;
  author: string;
}

const resourcesList: Resource[] = [
  {
    id: "1",
    title: "Walking with God in University: 8-Week Discipleship Guide",
    category: "Bible Study Guides",
    badge: "Featured Study",
    pages: "24 Pages",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
    desc: "A hands-on syllabus covering identity in Christ, time stewardship, handling doubt, and developing a vibrant prayer life.",
    author: "ACT Discipleship Team",
  },
  {
    id: "2",
    title: "The Gospel of John: 21-Day Collegiate Reading Plan",
    category: "Reading Plans",
    badge: "Daily Plan",
    pages: "12 Pages",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    desc: "Daily chapters with 3 reflective questions tailored for dorm quiet times, commuter rides, and coffee study breaks.",
    author: "Pastor Daniel K.",
  },
  {
    id: "3",
    title: "Overcoming Academic Anxiety: Biblical Peace in High-Stakes Exams",
    category: "Daily Devotionals",
    badge: "Mental Wellness",
    pages: "16 Pages",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    desc: "Scriptures and contemplative prayers to anchor your mind and combat performance fear during midterms and finals.",
    author: "Sister Bethany M.",
  },
  {
    id: "4",
    title: "Kingdom Ethics in Modern Science, Engineering & AI",
    category: "Bible Study Guides",
    badge: "Vocational Focus",
    pages: "28 Pages",
    image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80",
    desc: "Theological frameworks for students entering technological, laboratory, and engineering careers.",
    author: "Dr. Mark Wilson",
  },
  {
    id: "5",
    title: "The Lord's Prayer: Contemplative Companion for Dorm Rooms",
    category: "Downloadable PDFs",
    badge: "Spiritual Life",
    pages: "10 Pages",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    desc: "Deepening your personal intercession with structured historical commentary on Matthew 6.",
    author: "Rev. Dr. Emmanuel Vance",
  },
  {
    id: "6",
    title: "Faithful Stewardship: College Student Finances & Generosity",
    category: "Bible Study Guides",
    badge: "Practical Life",
    pages: "14 Pages",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
    desc: "Biblical wisdom on navigating tuition, part-time jobs, debt avoidance, and cultivating kingdom generosity on campus.",
    author: "ACT Pastoral Council",
  },
];

interface PrayerRequest {
  id: string;
  name: string;
  campus: string;
  topic: string;
  request: string;
  date: string;
  prayedCount: number;
  hasPrayed?: boolean;
}

export default function BiblePrayerPage() {
  const [activeTab, setActiveTab] = useState<"resources" | "prayer">("resources");
  const [resourceCategory, setResourceCategory] = useState("All");
  const [resourceSearch, setResourceSearch] = useState("");

  // Prayer state
  const [prayers, setPrayers] = useState<PrayerRequest[]>([
    {
      id: "1",
      name: "Hannah K. (Pre-Med)",
      campus: "Downtown Campus",
      topic: "Organic Chemistry Midterms",
      request: "Please pray for clarity of mind and peace as I prepare for heavy exams this week. Combating lots of stress.",
      date: "2 hours ago",
      prayedCount: 38,
    },
    {
      id: "2",
      name: "Anonymous Freshman",
      campus: "North Campus",
      topic: "Homesickness & Finding Christian Community",
      request: "First time moving away from family and feeling isolated in the dorms. Praying to find godly sisters and genuine friends.",
      date: "5 hours ago",
      prayedCount: 52,
    },
    {
      id: "3",
      name: "Caleb S. (Engineering)",
      campus: "West Science Center",
      topic: "Family Healing & Financial Provision",
      request: "My dad was recently hospitalized back home. Please pray for complete physical restoration and financial stability for my family.",
      date: "Yesterday",
      prayedCount: 74,
    },
  ]);

  const [formName, setFormName] = useState("");
  const [formCampus, setFormCampus] = useState("North Campus");
  const [formTopic, setFormTopic] = useState("");
  const [formRequest, setFormRequest] = useState("");
  const [formAnonymous, setFormAnonymous] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const categories = ["All", "Bible Study Guides", "Daily Devotionals", "Reading Plans", "Downloadable PDFs"];

  const filteredResources = resourcesList.filter((r) => {
    if (resourceCategory !== "All" && r.category !== resourceCategory) return false;
    if (resourceSearch.trim() !== "") {
      const q = resourceSearch.toLowerCase();
      if (!r.title.toLowerCase().includes(q) && !r.desc.toLowerCase().includes(q) && !r.author.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  const handlePrayClick = (id: string) => {
    setPrayers((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const hasPrayed = !p.hasPrayed;
          return {
            ...p,
            hasPrayed,
            prayedCount: hasPrayed ? p.prayedCount + 1 : p.prayedCount - 1,
          };
        }
        return p;
      })
    );
  };

  const handlePrayerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTopic.trim() || !formRequest.trim()) return;

    const newPrayer: PrayerRequest = {
      id: Date.now().toString(),
      name: formAnonymous || !formName.trim() ? "Anonymous Student" : formName,
      campus: formCampus,
      topic: formTopic,
      request: formRequest,
      date: "Just now",
      prayedCount: 1,
      hasPrayed: true,
    };

    setPrayers([newPrayer, ...prayers]);
    setSubmitSuccess(true);
    setFormTopic("");
    setFormRequest("");
    setFormName("");
    setFormAnonymous(false);

    setTimeout(() => {
      setSubmitSuccess(false);
    }, 4000);
  };

  return (
    <PublicLayout>
      <div className="flex flex-col w-full">
        {/* Top Ambient Banner */}
        <section className="relative w-full overflow-hidden bg-surface-container-low py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold">
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    menu_book
                  </span>
                  <span>Spiritual Disciplines &amp; Care Hub</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight">
                  Bible Resources &amp; Prayer Requests
                </h1>
                <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                  Equipping your spiritual journey with downloadable study guides, scripture plans,
                  and a confidential prayer community.
                </p>
              </div>

              {/* Global Switcher Navigation */}
              <div className="inline-flex p-1.5 rounded-full bg-surface-container-high shadow-xs border border-surface-container-high self-start lg:self-auto">
                <button
                  onClick={() => setActiveTab("resources")}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTab === "resources"
                      ? "bg-primary text-on-primary shadow-xs"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">library_books</span>
                  <span>Bible Resources</span>
                </button>
                <button
                  onClick={() => setActiveTab("prayer")}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTab === "prayer"
                      ? "bg-primary text-on-primary shadow-xs"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">volunteer_activism</span>
                  <span>Prayer Requests</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Scriptural Editorial Anchor Strip */}
        <section className="w-full bg-surface-container-lowest border-y border-surface-container-high/60 shadow-2xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-surface-container flex items-center justify-center shrink-0 text-secondary">
                <span className="material-symbols-outlined text-[20px]">auto_stories</span>
              </div>
              <p className="font-editorial-quote text-sm sm:text-base italic text-on-surface">
                “Your word is a lamp for my feet, a light on my path.”{" "}
                <span className="text-xs not-italic text-secondary font-bold ml-1 tracking-wider">
                  — PSALM 119:105
                </span>
              </p>
            </div>
            <div className="flex items-center gap-6 text-on-surface-variant text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-on-tertiary-container">verified</span>
                <span>Curated by ACT Theologians</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-secondary">lock</span>
                <span>100% Confidential Prayer</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Body */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
          {activeTab === "resources" ? (
            /* SECTION A: BIBLE RESOURCES */
            <div className="flex flex-col gap-8">
              {/* Search & Category Pills */}
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-surface-container-lowest p-3 rounded-2xl border border-surface-container-high/50 shadow-xs">
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                    search
                  </span>
                  <input
                    type="text"
                    value={resourceSearch}
                    onChange={(e) => setResourceSearch(e.target.value)}
                    placeholder="Search guides, passages, authors, or topics..."
                    className="w-full h-11 pl-11 pr-4 bg-surface-container-low rounded-xl text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-1 focus:ring-primary border border-surface-container-high/50"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setResourceCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                        resourceCategory === cat
                          ? "bg-primary text-on-primary shadow-xs"
                          : "bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resource Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map((item) => (
                  <article
                    key={item.id}
                    className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all border border-surface-container-high/50 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden bg-surface-container">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 flex gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-on-surface text-[11px] font-bold">
                            {item.category}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary text-[11px] font-bold">
                            {item.badge}
                          </span>
                        </div>
                        <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white text-[11px] flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">picture_as_pdf</span>
                          <span>{item.pages}</span>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col gap-2">
                        <span className="text-[11px] text-secondary font-bold uppercase tracking-wider">
                          By {item.author}
                        </span>
                        <h3 className="text-base font-bold text-on-surface group-hover:text-secondary transition-colors leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed mt-1">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <button
                        onClick={() => alert(`Starting download for "${item.title}". Check your downloads folder.`)}
                        className="w-full py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold flex items-center justify-center gap-2 transition-colors border border-surface-container-high/50"
                      >
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          download
                        </span>
                        Download Study Guide (PDF)
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            /* SECTION B: PRAYER REQUESTS */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Submit Prayer Request Form */}
              <div className="lg:col-span-5 bg-surface-container-lowest p-6 sm:p-8 rounded-3xl border border-surface-container-high/60 shadow-xs">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[18px]">volunteer_activism</span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface">Submit Prayer Request</h3>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-6">
                  Our pastoral staff, campus chaplains, and dedicated student intercessors pray over every request daily.
                </p>

                {submitSuccess && (
                  <div className="mb-4 p-3 rounded-2xl bg-tertiary-fixed/30 border border-tertiary-container/30 text-on-tertiary-container text-xs flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    Your prayer request has been submitted to the fellowship prayer chain.
                  </div>
                )}

                <form onSubmit={handlePrayerSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-on-surface block mb-1">
                      Your Name <span className="text-on-surface-variant font-normal">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={formName}
                      disabled={formAnonymous}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder={formAnonymous ? "Kept Anonymous" : "e.g. Samuel B."}
                      className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="anonCheck"
                      checked={formAnonymous}
                      onChange={(e) => setFormAnonymous(e.target.checked)}
                      className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="anonCheck" className="text-xs text-on-surface font-medium cursor-pointer">
                      Keep this request anonymous on community board
                    </label>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-on-surface block mb-1">Campus Chapter</label>
                    <select
                      value={formCampus}
                      onChange={(e) => setFormCampus(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                    >
                      <option value="North Campus">North Campus</option>
                      <option value="Downtown Campus">Downtown Campus</option>
                      <option value="West Science Center">West Science Center</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-on-surface block mb-1">Prayer Topic / Category</label>
                    <input
                      type="text"
                      required
                      value={formTopic}
                      onChange={(e) => setFormTopic(e.target.value)}
                      placeholder="e.g. Midterms &amp; Peace of Mind"
                      className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-on-surface block mb-1">Your Prayer Request</label>
                    <textarea
                      rows={4}
                      required
                      value={formRequest}
                      onChange={(e) => setFormRequest(e.target.value)}
                      placeholder="Share what is on your heart. How can the fellowship stand with you in faith?"
                      className="w-full p-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-primary text-on-primary font-bold text-xs hover:bg-primary-container transition-all shadow-md"
                  >
                    Submit for Prayer
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-on-surface-variant pt-1">
                    <span className="material-symbols-outlined text-[14px] text-secondary">verified_user</span>
                    <span>Confidential • Handled with Pastoral Care</span>
                  </div>
                </form>
              </div>

              {/* Right Column: Community Prayer Wall */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-on-surface">Community Prayer Wall</h3>
                    <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold">
                      {prayers.length} Active
                    </span>
                  </div>
                  <span className="text-xs text-on-surface-variant">Click &apos;Pray with them&apos; to stand in agreement</span>
                </div>

                <div className="space-y-4">
                  {prayers.map((prayer) => (
                    <div
                      key={prayer.id}
                      className="bg-surface-container-lowest p-5 rounded-3xl border border-surface-container-high/60 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-xs font-bold text-secondary">{prayer.topic}</span>
                          <h4 className="text-sm font-bold text-on-surface mt-0.5">{prayer.name}</h4>
                          <span className="text-[11px] text-on-surface-variant flex items-center gap-1 mt-0.5">
                            <span className="material-symbols-outlined text-[13px] text-secondary">location_on</span>
                            {prayer.campus} • {prayer.date}
                          </span>
                        </div>
                        <button
                          onClick={() => handlePrayClick(prayer.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                            prayer.hasPrayed
                              ? "bg-secondary text-on-secondary shadow-xs"
                              : "bg-surface-container hover:bg-surface-container-high text-on-surface"
                          }`}
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            {prayer.hasPrayed ? "favorite" : "volunteer_activism"}
                          </span>
                          <span>{prayer.prayedCount} Praying</span>
                        </button>
                      </div>

                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed bg-surface-container-low/60 p-3 rounded-2xl border border-surface-container-high/40">
                        &ldquo;{prayer.request}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
