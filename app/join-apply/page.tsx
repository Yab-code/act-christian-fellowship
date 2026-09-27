"use client";

import React, { useState } from "react";
import Link from "next/link";
import PublicLayout from "@/components/PublicLayout";
import {
  MdDiversity3,
  MdCheckCircle,
  MdVerified,
  MdSchedule,
  MdEditDocument,
  MdSupportAgent,
  MdHub,
  MdCheckBox,
  MdCheckBoxOutlineBlank,
  MdArrowForward,
  MdSend,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useCMS } from "@/lib/context/CMSContext";
import { submitApplication } from "@/lib/applications";

export default function JoinApplyPage() {
  const { language } = useLanguage();
  const isAmh = language === "am";
  const { getSectionData } = useCMS();
  const joinContent = getSectionData("join_apply_content");

  const [formData, setFormData] = useState({
    fullName: "",
    campus: "ACT Central University",
    department: "Computer Science",
    yearOfStudy: "Year 1 (Freshman)",
    phone: "",
    telegram: "",
    gender: "Female",
    faithJourney: "Growing in faith & looking for community",
    interests: ["Weekly Bible Study", "Campus Praise Nights"],
    notes: "",
    agreeToGuidelines: true,
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const interestOptions = [
    "Weekly Bible Study",
    "Campus Praise Nights",
    "Prayer Walks & Intercession",
    "Community Outreach & Volunteering",
    "Upperclassmen Mentorship",
    "Creative Arts & Tech Media",
  ];

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => {
      const exists = prev.interests.includes(interest);
      if (exists) {
        return { ...prev, interests: prev.interests.filter((i) => i !== interest) };
      } else {
        return { ...prev, interests: [...prev.interests, interest] };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      alert("Please complete required contact details.");
      return;
    }
    setSubmitting(true);
    try {
      await submitApplication(formData);
      setSubmitted(true);
    } catch (err) {
      console.error("Application submit error:", err);
      // Still show submitted so user experience is not disrupted
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      <div className="flex flex-col w-full">
        {/* Header Section */}
        <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold mb-3 shadow-xs">
            <MdDiversity3 className="text-[16px] text-secondary" />
            <span>{isAmh ? joinContent.badgeAm : joinContent.badgeEn}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight mb-3">
            {isAmh ? joinContent.titleAm : joinContent.titleEn}
          </h1>

          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            {isAmh ? joinContent.subtitleAm : joinContent.subtitleEn}
          </p>

          {/* Trust Ribbon */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs font-medium text-on-surface-variant">
            <div className="flex items-center gap-1.5">
              <MdCheckCircle className="text-secondary text-[18px]" />
              <span>{isAmh ? joinContent.trustPill1Am : joinContent.trustPill1En}</span>
            </div>
            <span className="hidden sm:inline text-outline-variant">•</span>
            <div className="flex items-center gap-1.5">
              <MdVerified className="text-secondary text-[18px]" />
              <span>{isAmh ? joinContent.trustPill2Am : joinContent.trustPill2En}</span>
            </div>
            <span className="hidden sm:inline text-outline-variant">•</span>
            <div className="flex items-center gap-1.5">
              <MdSchedule className="text-secondary text-[18px]" />
              <span>{isAmh ? joinContent.trustPill3Am : joinContent.trustPill3En}</span>
            </div>
          </div>
        </section>

        {/* 3-Step Timeline */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 border border-surface-container-high/60 shadow-xs">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-secondary font-bold">
                  Simple Onboarding Pathway
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-on-surface">How Your Membership Works</h2>
              </div>
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-sm">
                Getting connected to your collegiate community takes three simple beats.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-surface-container-high/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-bold text-sm">
                      01
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-surface-container font-semibold">2 Mins</span>
                  </div>
                  <h3 className="text-base font-bold text-on-surface mb-1">Submit Application</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Fill out the quick 2-minute student intake form below with your academic department, campus, and goals.
                  </p>
                </div>
                <div className="mt-4 pt-2 text-[11px] text-secondary font-semibold flex items-center gap-1 border-t border-surface-container-high/40">
                  <MdEditDocument className="text-[16px]" />
                  <span>Zero login barrier</span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-surface-container-high/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-bold text-sm">
                      02
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-surface-container font-semibold">24-48 Hrs</span>
                  </div>
                  <h3 className="text-base font-bold text-on-surface mb-1">Fellowship Review</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Our student coordinators and pastoral advisors thoughtfully review your profile to match you with peers in your faculty.
                  </p>
                </div>
                <div className="mt-4 pt-2 text-[11px] text-on-surface-variant font-semibold flex items-center gap-1 border-t border-surface-container-high/40">
                  <MdSupportAgent className="text-[16px]" />
                  <span>Department matching</span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-surface-container-high/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-bold text-sm">
                      03
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-semibold">Instant Access</span>
                  </div>
                  <h3 className="text-base font-bold text-on-surface mb-1">Welcome &amp; Connect</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Receive your invitation via Telegram/SMS, access exclusive study guides, and get plugged into a cozy campus cell group!
                  </p>
                </div>
                <div className="mt-4 pt-2 text-[11px] text-on-tertiary-container font-semibold flex items-center gap-1 border-t border-surface-container-high/40">
                  <MdHub className="text-[16px]" />
                  <span>Warm family welcome</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Application Form Container */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16">
          <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-10 border border-surface-container-high/70 shadow-md">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 1. Academic & Personal */}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs flex items-center justify-center font-bold">
                      1
                    </span>
                    <h3 className="text-lg font-bold text-on-surface">Academic &amp; Personal Info</h3>
                  </div>
                  <p className="text-xs text-on-surface-variant mb-4">
                    Helps us plug you into cell groups with fellow students on your campus.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">
                        Full Name <span className="text-error">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Maya Tesfaye"
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">Campus Chapter</label>
                      <select
                        value={formData.campus}
                        onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                      >
                        <option value="ACT Central University">ACT Central University</option>
                        <option value="North Campus">North Campus</option>
                        <option value="Downtown Campus">Downtown Campus</option>
                        <option value="West Science & Tech Center">West Science &amp; Tech Center</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">
                        Academic Department / Faculty
                      </label>
                      <select
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                      >
                        <option value="Computer Science">Computer Science &amp; IT</option>
                        <option value="Business & Economics">Business &amp; Economics</option>
                        <option value="Engineering & Architecture">Engineering &amp; Architecture</option>
                        <option value="Medicine & Health Sciences">Medicine &amp; Health Sciences</option>
                        <option value="Humanities & Social Sciences">Humanities &amp; Social Sciences</option>
                        <option value="Natural & Computational Sciences">Natural &amp; Computational Sciences</option>
                        <option value="Law & Governance">Law &amp; Governance</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">Year / Academic Level</label>
                      <select
                        value={formData.yearOfStudy}
                        onChange={(e) => setFormData({ ...formData, yearOfStudy: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                      >
                        <option value="Year 1 (Freshman)">Year 1 (Freshman)</option>
                        <option value="Year 2 (Sophomore)">Year 2 (Sophomore)</option>
                        <option value="Year 3 (Junior)">Year 3 (Junior)</option>
                        <option value="Year 4 (Senior)">Year 4 (Senior)</option>
                        <option value="Graduate / Post-grad">Graduate / Post-grad</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">
                        Phone Number <span className="text-error">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+251 9... or 555-..."
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">
                        Telegram Username <span className="text-on-surface-variant font-normal">(recommended)</span>
                      </label>
                      <input
                        type="text"
                        value={formData.telegram}
                        onChange={(e) => setFormData({ ...formData, telegram: e.target.value })}
                        placeholder="@username"
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">Gender</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Spiritual Background & Interests */}
                <div className="pt-4 border-t border-surface-container-high/60">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs flex items-center justify-center font-bold">
                      2
                    </span>
                    <h3 className="text-lg font-bold text-on-surface">Fellowship &amp; Spiritual Interests</h3>
                  </div>
                  <p className="text-xs text-on-surface-variant mb-4">
                    Tell us where you are at and what you hope to experience this semester.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">
                        Current Spiritual Season
                      </label>
                      <select
                        value={formData.faithJourney}
                        onChange={(e) => setFormData({ ...formData, faithJourney: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                      >
                        <option value="Growing in faith & looking for community">
                          Committed follower of Jesus looking for deep fellowship
                        </option>
                        <option value="Curious about faith & exploring Christianity">
                          Curious &amp; exploring questions about Jesus
                        </option>
                        <option value="Re-connecting after some time away">
                          Re-connecting with God after some time away
                        </option>
                        <option value="Just looking for friendly campus friends">
                          Looking for wholesome collegiate friends
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-2">
                        Areas You Want to Explore (Select all that apply)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {interestOptions.map((opt) => {
                          const isChecked = formData.interests.includes(opt);
                          return (
                            <button
                              type="button"
                              key={opt}
                              onClick={() => handleInterestToggle(opt)}
                              className={`p-3 rounded-xl text-xs font-medium text-left flex items-center justify-between border transition-all ${
                                isChecked
                                  ? "bg-secondary-fixed/30 border-secondary text-on-surface font-semibold"
                                  : "bg-surface-container-low border-surface-container-high/60 text-on-surface-variant hover:text-on-surface"
                              }`}
                            >
                              <span>{opt}</span>
                              {isChecked ? (
                                <MdCheckBox className="text-[18px] text-secondary" />
                              ) : (
                                <MdCheckBoxOutlineBlank className="text-[18px]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">
                        Any Questions or Notes for Our Leaders?
                      </label>
                      <textarea
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="e.g. Interested in leading worship guitar, or asking about dormitory study locations..."
                        className="w-full p-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Agreement & Submit */}
                <div className="pt-4 border-t border-surface-container-high/60 space-y-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="agreementCheck"
                      checked={formData.agreeToGuidelines}
                      onChange={(e) => setFormData({ ...formData, agreeToGuidelines: e.target.checked })}
                      required
                      className="w-4 h-4 rounded text-secondary cursor-pointer"
                    />
                    <label htmlFor="agreementCheck" className="text-xs text-on-surface cursor-pointer">
                      I agree to fellowship community guidelines and respectful conduct within ACT Christian Fellowship.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-secondary hover:bg-secondary-container text-on-secondary hover:text-on-secondary-container font-bold text-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Submit Membership Application</span>
                    <MdArrowForward className="text-[18px]" />
                  </button>

                  <p className="text-center text-[11px] text-on-surface-variant">
                    By submitting, your application is queued for review by our campus pastoral advisors.
                  </p>
                </div>
              </form>
            ) : (
              /* Success Screen */
              <div className="py-8 text-center flex flex-col items-center gap-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-on-tertiary-container/20 text-on-tertiary-container flex items-center justify-center">
                  <MdVerified className="text-[36px]" />
                </div>
                <h3 className="text-2xl font-extrabold text-on-surface">
                  {isAmh ? joinContent.successTitleAm : joinContent.successTitleEn}
                </h3>
                <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
                  {isAmh ? joinContent.successMessageAm : joinContent.successMessageEn}{" "}
                  (<strong>{formData.fullName}</strong> — <strong>{formData.campus}</strong>)
                </p>

                <div className="bg-surface-container p-4 rounded-2xl max-w-sm w-full text-left text-xs space-y-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Department:</span>
                    <span className="font-semibold text-on-surface">{formData.department}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Level:</span>
                    <span className="font-semibold text-on-surface">{formData.yearOfStudy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Contact:</span>
                    <span className="font-semibold text-on-surface">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Telegram:</span>
                    <span className="font-semibold text-secondary">{formData.telegram || "None"}</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href="https://t.me/ACT_FELLOW"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-on-secondary text-xs font-bold shadow-xs hover:bg-secondary-container hover:text-on-secondary-container transition-all"
                  >
                    <MdSend className="text-[16px]" />
                    Join Fellowship Telegram
                  </a>
                  <Link
                    href="/"
                    className="px-5 py-2.5 rounded-full bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high transition-colors"
                  >
                    Return to Home
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
