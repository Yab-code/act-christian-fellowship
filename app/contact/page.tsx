"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/PublicLayout";

export default function ContactPage() {
  const [formSent, setFormSent] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setFormSent(true);
    setTimeout(() => {
      setName("");
      setContact("");
      setMessage("");
    }, 1000);
  };

  return (
    <PublicLayout>
      <div className="flex flex-col w-full">
        {/* Header Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container w-fit border border-surface-container-high/60">
              <span className="material-symbols-outlined text-[18px] text-secondary">
                forum
              </span>
              <span className="text-xs text-secondary uppercase tracking-wider font-bold">
                Always Open to Listen
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
              Get in Touch &amp; Connect
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Have questions about fellowship gatherings, campus locations, or need pastoral guidance?
              We&apos;re here for you every step of the way.
            </p>
          </div>
        </section>

        {/* Telegram Spotlight Card */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] text-white shadow-xl border border-surface-container-high/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 relative z-10">
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container shadow-xs">
                    <span className="material-symbols-outlined text-[20px]">send</span>
                  </span>
                  <span className="text-xs uppercase tracking-wider text-secondary-fixed font-bold">
                    Instant Fellowship Hub
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white text-[11px] font-medium">
                    Over 640+ Students Active
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                  Join us on Telegram
                </h2>
                <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed">
                  Our Telegram group and channel is the fastest way to get weekly campus announcements,
                  prayer chains, room changes, and event updates directly on your phone.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-on-secondary text-sm font-bold hover:bg-secondary-container hover:text-on-secondary-container transition-all shadow-md"
                    href="https://t.me/ACT_FELLOW"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Open @ACT_FELLOW</span>
                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                  </a>
                  <div className="flex items-center gap-1.5 text-xs text-gray-300">
                    <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">
                      verified
                    </span>
                    <span>Official ACT Verified Community Group</span>
                  </div>
                </div>
              </div>

              {/* QR Code Card */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center">
                <div className="p-5 rounded-2xl bg-white text-on-surface shadow-lg flex flex-col items-center text-center max-w-xs w-full">
                  <div className="w-36 h-36 bg-gray-50 rounded-xl p-2 flex items-center justify-center border border-gray-200">
                    <svg className="w-full h-full text-slate-900" fill="currentColor" viewBox="0 0 100 100">
                      <path d="M10 10h30v30h-30zM16 16v18h18v-18zM22 22h6v6h-6zM60 10h30v30h-30zM66 16v18h18v-18zM72 22h6v6h-6zM10 60h30v30h-30zM16 66v18h18v-18zM22 72h6v6h-6zM50 10h6v12h-6zM50 28h6v12h-6zM50 50h6v6h-6zM60 50h12v6h-12zM78 50h12v12h-12zM60 62h6v12h-6zM72 62h6v6h-6zM84 68h6v12h-6zM50 68h6v12h-6zM60 80h12v10h-12zM78 86h12v4h-12z"></path>
                    </svg>
                  </div>
                  <span className="text-xs font-bold mt-3">Scan with Phone Camera</span>
                  <span className="text-[11px] text-on-surface-variant font-mono mt-0.5">
                    t.me/ACT_FELLOW
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Card Bento Grid Channels */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="flex flex-col gap-1 mb-6">
            <span className="text-xs uppercase tracking-wider text-secondary font-bold">
              Direct Channels
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-on-surface">
              Reach the Leadership Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Telegram */}
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary mb-2">
                  <span className="material-symbols-outlined text-[24px]">chat</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface">Telegram Chat</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Fastest community response for urgent campus questions &amp; event updates.
                </p>
              </div>
              <div className="pt-4 border-t border-surface-container-high/40 mt-4 flex flex-col gap-1">
                <span className="text-[11px] text-on-tertiary-container font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
                  Instant replies
                </span>
                <a
                  href="https://t.me/ACT_FELLOW"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-on-surface hover:text-secondary flex items-center gap-1"
                >
                  @ACT_FELLOW
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary mb-2">
                  <span className="material-symbols-outlined text-[24px]">mail</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface">Official Email</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  General inquiries, inter-collegiate partnerships, and administrative support.
                </p>
              </div>
              <div className="pt-4 border-t border-surface-container-high/40 mt-4 flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant">Replies within 24 hours</span>
                <a
                  href="mailto:contact@actfellowship.org"
                  className="text-xs font-bold text-on-surface hover:text-secondary flex items-center gap-1 break-all"
                >
                  contact@actfellowship.org
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary mb-2">
                  <span className="material-symbols-outlined text-[24px]">call</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface">Phone Helpline</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Urgent pastoral prayer requests, student crisis support, and direct coordination.
                </p>
              </div>
              <div className="pt-4 border-t border-surface-container-high/40 mt-4 flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant">Mon – Sat, 9am – 8pm</span>
                <a
                  href="tel:5553492821"
                  className="text-xs font-bold text-on-surface hover:text-secondary flex items-center gap-1"
                >
                  (555) 349-2821
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Office Chapel */}
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary mb-2">
                  <span className="material-symbols-outlined text-[24px]">meeting_room</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface">Fellowship Chapels</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Physical student rooms and prayer spaces reserved across all 3 ACT main campus facilities.
                </p>
              </div>
              <div className="pt-4 border-t border-surface-container-high/40 mt-4 flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant">Drop-ins welcomed</span>
                <span className="text-xs font-bold text-on-surface">
                  Student Union, Room 204
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Message Form & Campus Accordion Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-6 sm:p-8 rounded-3xl border border-surface-container-high/60 shadow-xs">
              <h3 className="text-xl font-bold text-on-surface mb-1">Send a Message</h3>
              <p className="text-xs text-on-surface-variant mb-6">
                Fill in the form below and an ACT campus coordinator will follow up with you.
              </p>

              {formSent ? (
                <div className="p-6 rounded-2xl bg-tertiary-fixed/30 border border-tertiary-container/30 text-on-tertiary-container flex flex-col items-center text-center gap-2">
                  <span className="material-symbols-outlined text-3xl">check_circle</span>
                  <h4 className="font-bold text-base">Message Sent Successfully!</h4>
                  <p className="text-xs max-w-sm">
                    Thank you, <strong>{name}</strong>. We received your note and will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setFormSent(false)}
                    className="mt-2 px-4 py-1.5 rounded-full bg-surface-container text-on-surface text-xs font-semibold"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Daniel Abebe"
                        className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">Email or Telegram</label>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="daniel@email.com or @username"
                        className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-on-surface block mb-1">Inquiry Subject</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Joining a Small Group">Joining a Small Group</option>
                      <option value="Event / Retreat Questions">Event / Retreat Questions</option>
                      <option value="Pastoral Care / Counseling">Pastoral Care / Counseling</option>
                      <option value="Faculty / Inter-chapter Partnership">Faculty / Inter-chapter Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-on-surface block mb-1">Your Message</label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our fellowship community serve or assist you?"
                      className="w-full p-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-primary text-on-primary font-bold text-xs hover:bg-primary-container transition-all shadow-xs"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Campus Directory Info */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h3 className="text-xl font-bold text-on-surface">Campus Chapters</h3>

              <div className="space-y-3">
                {[
                  {
                    name: "North Campus Chapter",
                    location: "Student Union Building, Room 204",
                    meets: "Tuesdays 7:30 PM & Fridays 6:00 PM",
                    contact: "north@actfellowship.org",
                  },
                  {
                    name: "Downtown Campus Chapter",
                    location: "School of Business & Arts Hall, Lounge 3",
                    meets: "Thursdays 6:30 PM & Fridays 7:00 PM",
                    contact: "downtown@actfellowship.org",
                  },
                  {
                    name: "West Science & Tech Center",
                    location: "Engineering Complex, Room 112",
                    meets: "Wednesdays 8:00 PM",
                    contact: "west@actfellowship.org",
                  },
                ].map((chap) => (
                  <div
                    key={chap.name}
                    className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/60 shadow-2xs"
                  >
                    <h4 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        domain
                      </span>
                      {chap.name}
                    </h4>
                    <p className="text-xs text-on-surface-variant mt-1.5 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                        place
                      </span>
                      {chap.location}
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px] text-secondary">
                        schedule
                      </span>
                      {chap.meets}
                    </p>
                    <p className="text-[11px] text-secondary font-semibold mt-2">
                      {chap.contact}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
