"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import {
  MdForum,
  MdSend,
  MdOpenInNew,
  MdVerified,
  MdChat,
  MdArrowForward,
  MdMail,
  MdCall,
  MdMeetingRoom,
  MdCheckCircle,
  MdDomain,
  MdPlace,
  MdSchedule,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useCMS } from "@/lib/context/CMSContext";

export default function ContactPage() {
  const { language } = useLanguage();
  const isAmh = language === "am";
  const { getSectionData } = useCMS();
  const contactContent = getSectionData("contact_content");

  const [formSent, setFormSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSending(true);
    try {
      const { sendContactMessage } = await import("@/lib/contactMessages");
      await sendContactMessage({
        sender: name,
        email: contact.includes("@") ? contact : "",
        phone: !contact.includes("@") ? contact : "",
        subject,
        message,
      });
      setFormSent(true);
      setTimeout(() => {
        setName("");
        setContact("");
        setMessage("");
      }, 1000);
    } catch (err) {
      console.error("Error saving contact message:", err);
      setFormSent(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <PublicLayout>
      <div className="flex flex-col w-full">
        {/* Header Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container w-fit border border-surface-container-high/60">
              <MdForum className="text-[18px] text-secondary" />
              <span className="text-xs text-secondary uppercase tracking-wider font-bold">
                {isAmh ? contactContent.tagAm : contactContent.tagEn}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
              {isAmh ? contactContent.titleAm : contactContent.titleEn}
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              {isAmh ? contactContent.subtitleAm : contactContent.subtitleEn}
            </p>
          </div>
        </section>

        {/* Telegram Spotlight Card */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="relative overflow-hidden rounded-3xl bg-[#121a2d] text-white shadow-xl border border-surface-container-high/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 relative z-10">
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary shadow-xs">
                    <MdSend className="text-[20px]" />
                  </span>
                  <span className="text-xs uppercase tracking-wider text-primary font-bold">
                    {isAmh ? "የቴሌግራም ማዕከል" : "Instant Fellowship Hub"}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white text-[11px] font-medium">
                    {isAmh ? "ከ 640+ በላይ ተማሪዎች" : "Over 640+ Students Active"}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                  {isAmh ? contactContent.telegramBannerTitleAm : contactContent.telegramBannerTitleEn}
                </h2>
                <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed">
                  {isAmh ? contactContent.telegramBannerDescAm : contactContent.telegramBannerDescEn}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary/90 transition-all shadow-md"
                    href={contactContent.telegramUrl || "https://t.me/ACT_FELLOW"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{isAmh ? `ይክፈቱ ${contactContent.telegramTag || "@ACT_FELLOW"}` : `Open ${contactContent.telegramTag || "@ACT_FELLOW"}`}</span>
                    <MdOpenInNew className="text-[18px]" />
                  </a>
                  <div className="flex items-center gap-1.5 text-xs text-gray-300">
                    <MdVerified className="text-[18px] text-tertiary-fixed" />
                    <span>{isAmh ? "ይፋዊ የተረጋገጠ ማህበረሰብ" : "Official ACT Verified Community Group"}</span>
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
                  <span className="text-xs font-bold mt-3">{isAmh ? "በካሜራ ይቃኙ" : "Scan with Phone Camera"}</span>
                  <span className="text-[11px] text-on-surface-variant font-mono mt-0.5">
                    {contactContent.telegramTag || "t.me/ACT_FELLOW"}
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
              {isAmh ? "ቀጥታ መስመሮች" : "Direct Channels"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-on-surface">
              {isAmh ? "አመራሩን ያግኙ" : "Reach the Leadership Team"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Telegram */}
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary mb-2">
                  <MdChat className="text-[24px]" />
                </div>
                <h3 className="text-lg font-bold text-on-surface">
                  {isAmh ? "የቴሌግራም ውይይት" : "Telegram Chat"}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isAmh ? "ፈጣን የግቢ ጥያቄዎች እና የክስተት ማሳወቂያዎች።" : "Fastest community response for urgent campus questions & event updates."}
                </p>
              </div>
              <div className="pt-4 border-t border-surface-container-high/40 mt-4 flex flex-col gap-1">
                <span className="text-[11px] text-on-tertiary-container font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
                  {isAmh ? "ፈጣን ምላሾች" : "Instant replies"}
                </span>
                <a
                  href={contactContent.telegramUrl || "https://t.me/ACT_FELLOW"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-on-surface hover:text-secondary flex items-center gap-1"
                >
                  {contactContent.telegramTag || "@ACT_FELLOW"}
                  <MdArrowForward className="text-[14px]" />
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary mb-2">
                  <MdMail className="text-[24px]" />
                </div>
                <h3 className="text-lg font-bold text-on-surface">
                  {isAmh ? "ይፋዊ ኢሜይል" : "Official Email"}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isAmh ? "አጠቃላይ ጥያቄዎች፣ የኮሌጅ አጋርነቶች እና የአስተዳደር ድጋፍ።" : "General inquiries, inter-collegiate partnerships, and administrative support."}
                </p>
              </div>
              <div className="pt-4 border-t border-surface-container-high/40 mt-4 flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant">
                  {isAmh ? "በ24 ሰዓታት ውስጥ ምላሽ" : "Replies within 24 hours"}
                </span>
                <a
                  href={`mailto:${contactContent.email || "contact@actfellowship.org"}`}
                  className="text-xs font-bold text-on-surface hover:text-secondary flex items-center gap-1 break-all"
                >
                  {contactContent.email || "contact@actfellowship.org"}
                  <MdArrowForward className="text-[14px]" />
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary mb-2">
                  <MdCall className="text-[24px]" />
                </div>
                <h3 className="text-lg font-bold text-on-surface">
                  {isAmh ? "የስልክ መስመር" : "Phone Helpline"}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isAmh ? "አስቸኳይ የጸሎት ጥያቄዎች እና የተማሪዎች ድጋፍ።" : "Urgent pastoral prayer requests, student crisis support, and direct coordination."}
                </p>
              </div>
              <div className="pt-4 border-t border-surface-container-high/40 mt-4 flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant">
                  {isAmh ? "ሰኞ – ቅዳሜ፣ 3:00 - 2:00" : "Mon – Sat, 9am – 8pm"}
                </span>
                <a
                  href={`tel:${(contactContent.phone || "5553492821").replace(/[^0-9]/g, "")}`}
                  className="text-xs font-bold text-on-surface hover:text-secondary flex items-center gap-1"
                >
                  {contactContent.phone || "(555) 349-2821"}
                  <MdArrowForward className="text-[14px]" />
                </a>
              </div>
            </div>

            {/* Office Chapel */}
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary mb-2">
                  <MdMeetingRoom className="text-[24px]" />
                </div>
                <h3 className="text-lg font-bold text-on-surface">
                  {isAmh ? "የጸሎት ክፍሎች" : "Fellowship Chapels"}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isAmh ? "በሁሉም 3 ዋና የ ACT ግቢዎች የተያዙ የጸሎት ቦታዎች።" : "Physical student rooms and prayer spaces reserved across all 3 ACT main campus facilities."}
                </p>
              </div>
              <div className="pt-4 border-t border-surface-container-high/40 mt-4 flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant">
                  {isAmh ? "በቀጥታ መምጣት ይቻላል" : "Drop-ins welcomed"}
                </span>
                <span className="text-xs font-bold text-on-surface">
                  {isAmh ? contactContent.locationAm : contactContent.locationEn}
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
                  <MdCheckCircle className="text-3xl" />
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
              <h3 className="text-xl font-bold text-on-surface">
                {isAmh ? "የግቢ ክፍሎች" : "Campus Chapters"}
              </h3>

              <div className="space-y-3">
                {(contactContent.chapters && contactContent.chapters.length > 0
                  ? contactContent.chapters
                  : [
                      {
                        id: "1",
                        nameEn: "North Campus Chapter",
                        nameAm: "የሰሜን ግቢ ቅርንጫፍ",
                        locationEn: "Student Union Building, Room 204",
                        locationAm: "የተማሪዎች ህብረት ህንፃ፣ ክፍል 204",
                        meetsEn: "Tuesdays 7:30 PM & Fridays 6:00 PM",
                        meetsAm: "ማክሰኞ 1:30 & አርብ 12:00",
                        email: "north@actfellowship.org",
                      },
                      {
                        id: "2",
                        nameEn: "Downtown Campus Chapter",
                        nameAm: "የዳውንታውን ግቢ ቅርንጫፍ",
                        locationEn: "School of Business & Arts Hall, Lounge 3",
                        locationAm: "የንግድ እና ስነጥበብ አዳራሽ፣ ላውንጅ 3",
                        meetsEn: "Thursdays 6:30 PM & Fridays 7:00 PM",
                        meetsAm: "ሐሙስ 12:30 & አርብ 1:00",
                        email: "downtown@actfellowship.org",
                      },
                      {
                        id: "3",
                        nameEn: "West Science & Tech Center",
                        nameAm: "የምዕራብ ሳይንስ እና ቴክኖሎጂ ማዕከል",
                        locationEn: "Engineering Complex, Room 112",
                        locationAm: "የኢንጂነሪንግ ህንፃ፣ ክፍል 112",
                        meetsEn: "Wednesdays 8:00 PM",
                        meetsAm: "ረቡዕ 2:00",
                        email: "west@actfellowship.org",
                      },
                    ]
                ).map((chap, idx) => (
                  <div
                    key={chap.id || idx}
                    className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/60 shadow-2xs"
                  >
                    <h4 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                      <MdDomain className="text-[18px] text-secondary" />
                      {isAmh ? chap.nameAm : chap.nameEn}
                    </h4>
                    <p className="text-xs text-on-surface-variant mt-1.5 flex items-center gap-1.5">
                      <MdPlace className="text-[16px] text-on-surface-variant" />
                      {isAmh ? chap.locationAm : chap.locationEn}
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1 flex items-center gap-1.5">
                      <MdSchedule className="text-[16px] text-secondary" />
                      {isAmh ? chap.meetsAm : chap.meetsEn}
                    </p>
                    <p className="text-[11px] text-secondary font-semibold mt-2">
                      {chap.email}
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
