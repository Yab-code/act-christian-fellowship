import React from "react";
import Link from "next/link";
import PublicLayout from "@/components/PublicLayout";

export default function HomePage() {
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
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  Collegiate Ministry Across ACT Campuses
                </div>
                <h1 className="font-extrabold tracking-tight text-on-surface text-3xl sm:text-4xl lg:text-5xl lg:leading-tight">
                  Faith, Community &amp; Purpose on Campus
                </h1>
                <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
                  ACT Christian Fellowship connects college students across ACT-affiliated
                  universities through transformative Christian community, vibrant worship,
                  and lifelong discipleship.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/join-apply"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary text-sm font-bold tracking-wide hover:bg-primary-container transition-all shadow-md hover:shadow-lg"
                  >
                    Join the Fellowship
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </Link>
                  <Link
                    href="/events"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-all"
                  >
                    View Events
                  </Link>
                </div>

                {/* Quick Stats Pills */}
                <div className="flex flex-wrap items-center gap-2.5 pt-4">
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest shadow-xs border border-surface-container-high/50">
                    <span className="material-symbols-outlined text-secondary text-[20px]">
                      school
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-on-surface">
                      8 Campus Chapters
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest shadow-xs border border-surface-container-high/50">
                    <span className="material-symbols-outlined text-on-tertiary-container text-[20px]">
                      groups
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-on-surface">
                      500+ Active Students
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest shadow-xs border border-surface-container-high/50">
                    <span className="material-symbols-outlined text-secondary text-[20px]">
                      event_repeat
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-on-surface">
                      Weekly Gatherings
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
                    src="/images/students_gathered.png"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent flex flex-col justify-end p-6">
                    <span className="text-xs text-white/80 uppercase font-semibold tracking-wider">
                      Campus Gathering
                    </span>
                    <p className="text-xl font-bold text-white">
                      Midweek Quad Fellowship
                    </p>
                  </div>
                </div>

                {/* Overlapping Badge */}
                <div className="absolute -bottom-4 -left-4 bg-surface-container-lowest p-3.5 rounded-2xl shadow-lg border border-surface-container-high hidden sm:flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined">
                      volunteer_activism
                    </span>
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
                    alt="Acoustic worship night with students singing praises by candlelight"
                    className="w-full h-[340px] sm:h-[400px] object-cover group-hover:scale-102 transition-transform duration-500"
                    src="/images/students_worship.png"
                  />
                </div>
                {/* Accent Quote Overlay */}
                <div className="absolute bottom-4 right-4 bg-surface-container-lowest/95 backdrop-blur-md p-4 rounded-2xl shadow-md max-w-xs hidden sm:block border border-surface-container-high/50">
                  <p className="font-editorial-quote text-sm sm:text-base italic text-on-surface">
                    &ldquo;Here, nobody walks through university alone.&rdquo;
                  </p>
                  <p className="text-xs text-secondary font-semibold mt-1">
                    — Maya T., Biology &apos;26
                  </p>
                </div>
              </div>

              {/* Welcome Text */}
              <div className="lg:col-span-6 flex flex-col items-start gap-4 order-1 lg:order-2">
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                  Who We Are
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface tracking-tight">
                  A Home Away From Home
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  University life can be thrilling yet disorienting. ACT Christian Fellowship
                  is a living room for your soul in the center of campus. We welcome students
                  from all walks of life, denominations, and academic disciplines to uncover
                  deep purpose, ask tough theological questions, and establish authentic,
                  lifelong friendships.
                </p>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Whether you grew up in Sunday school or are simply curious about Jesus, you
                  will find open doors, honest conversations, and genuine hospitality every day
                  of the week.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors"
                  >
                    Learn More About Us
                    <span className="material-symbols-outlined text-[18px]">
                      chevron_right
                    </span>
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
                <span className="material-symbols-outlined text-[16px]">
                  menu_book
                </span>
                Verse of the Week • Walking in Purpose
              </div>
              <div className="relative max-w-2xl mx-auto">
                <span className="material-symbols-outlined text-secondary/30 text-[42px] select-none block mb-1">
                  format_quote
                </span>
                <p className="font-editorial-quote text-lg sm:text-2xl text-on-surface italic leading-relaxed">
                  &ldquo;Don&apos;t let anyone look down on you because you are young,
                  but set an example for the believers in speech, in conduct, in love, in
                  faith and in purity.&rdquo;
                </p>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-secondary mt-3">
                  — 1 Timothy 4:12 (NIV)
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-semibold">
                <Link
                  href="/bible-prayer"
                  className="inline-flex items-center gap-1.5 text-on-surface hover:text-secondary transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    menu_book
                  </span>
                  Explore Study Notes
                </Link>
                <span className="text-outline-variant">•</span>
                <Link
                  href="/bible-prayer"
                  className="inline-flex items-center gap-1.5 text-on-surface hover:text-secondary transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    favorite
                  </span>
                  Submit Prayer Request
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. UPCOMING EVENTS */}
        <section className="w-full py-14 sm:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                  Gatherings
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface tracking-tight">
                  Upcoming Events
                </h2>
              </div>
              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:underline"
              >
                Full Calendar
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Event 1 */}
              <div className="flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow border border-surface-container-high/60 group">
                <div className="relative h-48 bg-surface-container overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="Campus worship night"
                    src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80"
                  />
                  <div className="absolute top-3 left-3 bg-primary text-on-primary px-3 py-1.5 rounded-xl text-center shadow-md">
                    <span className="block uppercase font-bold text-[10px] text-secondary-fixed">
                      OCT
                    </span>
                    <span className="block text-lg font-black leading-none">
                      17
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-secondary">
                      Worship &amp; Praise
                    </span>
                    <h3 className="text-lg font-bold text-on-surface">
                      Campus Worship Night &amp; Testimonies
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Join us for an uplifting evening of student-led acoustic worship, open mic
                      faith stories, and quiet prayer ministry.
                    </p>
                    <div className="flex flex-col gap-1 pt-2 text-xs text-on-surface-variant">
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          schedule
                        </span>
                        Friday, Oct 17 • 7:00 PM
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          location_on
                        </span>
                        ACT Central Chapel
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/events"
                    className="w-full py-2 rounded-xl bg-surface-container text-center text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors"
                  >
                    View Event Details
                  </Link>
                </div>
              </div>

              {/* Event 2 */}
              <div className="flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow border border-surface-container-high/60 group">
                <div className="relative h-48 bg-surface-container overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="Study retreat"
                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
                  />
                  <div className="absolute top-3 left-3 bg-primary text-on-primary px-3 py-1.5 rounded-xl text-center shadow-md">
                    <span className="block uppercase font-bold text-[10px] text-secondary-fixed">
                      OCT
                    </span>
                    <span className="block text-lg font-black leading-none">
                      21
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-secondary">
                      Study &amp; Community
                    </span>
                    <h3 className="text-lg font-bold text-on-surface">
                      Midterm Coffee &amp; Quiet Study Retreat
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      De-stress during exams with complimentary artisan coffee, snacks, silent
                      study spaces, and periodic ten-minute prayer pauses.
                    </p>
                    <div className="flex flex-col gap-1 pt-2 text-xs text-on-surface-variant">
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          schedule
                        </span>
                        Tuesday, Oct 21 • 2:00 PM
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          location_on
                        </span>
                        Student Commons Hall B
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/events"
                    className="w-full py-2 rounded-xl bg-surface-container text-center text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors"
                  >
                    View Event Details
                  </Link>
                </div>
              </div>

              {/* Event 3 */}
              <div className="flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow border border-surface-container-high/60 group">
                <div className="relative h-48 bg-surface-container overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="Welcome dinner"
                    src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80"
                  />
                  <div className="absolute top-3 left-3 bg-primary text-on-primary px-3 py-1.5 rounded-xl text-center shadow-md">
                    <span className="block uppercase font-bold text-[10px] text-secondary-fixed">
                      OCT
                    </span>
                    <span className="block text-lg font-black leading-none">
                      25
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-secondary">
                      Social &amp; Hospitality
                    </span>
                    <h3 className="text-lg font-bold text-on-surface">
                      Freshman &amp; Sophomore Welcome Dinner
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Free catered dinner for all first- and second-year students. Meet chapter
                      leaders, find a small group, and win door prizes.
                    </p>
                    <div className="flex flex-col gap-1 pt-2 text-xs text-on-surface-variant">
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          schedule
                        </span>
                        Saturday, Oct 25 • 6:00 PM
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          location_on
                        </span>
                        Fellowship Dining Lounge
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/events"
                    className="w-full py-2 rounded-xl bg-surface-container text-center text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors"
                  >
                    View Event Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. LATEST ANNOUNCEMENTS */}
        <section className="w-full py-12 sm:py-16 bg-surface-container-low border-t border-surface-container-high/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                  News &amp; Updates
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-on-surface">
                  Latest Announcements
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container-high/50 flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs text-on-surface-variant">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container font-medium">
                      Retreats
                    </span>
                    <span>Oct 10, 2025</span>
                  </div>
                  <h3 className="text-base font-bold text-on-surface mt-1">
                    Fall Retreat 2025 Registration Now Open
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Escape campus noise for a mountain retreat packed with fireside devotionals,
                    lake hikes, and unforgettable memories. Early bird rates available!
                  </p>
                </div>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:underline pt-4"
                >
                  Read More
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container-high/50 flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs text-on-surface-variant">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container font-medium">
                      Leadership
                    </span>
                    <span>Oct 6, 2025</span>
                  </div>
                  <h3 className="text-base font-bold text-on-surface mt-1">
                    Volunteer Mentors Needed for First-Year Discipleship
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Upperclassmen interested in walking alongside new students in weekly
                    one-on-one mentorship are invited to apply for the mentorship cohort.
                  </p>
                </div>
                <Link
                  href="/join-apply"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:underline pt-4"
                >
                  Read More
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container-high/50 flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs text-on-surface-variant">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container font-medium">
                      Small Groups
                    </span>
                    <span>Oct 1, 2025</span>
                  </div>
                  <h3 className="text-base font-bold text-on-surface mt-1">
                    New Semester Weekly Bible Study Groups Announced
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Over 24 small groups are meeting across dorm lounges, campus dining halls,
                    and nearby student housing. Find your weekly circle today.
                  </p>
                </div>
                <Link
                  href="/bible-prayer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:underline pt-4"
                >
                  Read More
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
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
              {[
                {
                  title: "Bible Study",
                  icon: "menu_book",
                  desc: "Practical Scripture examination relevant to tough college questions, ethics, vocational calling, and personal growth.",
                },
                {
                  title: "Prayer",
                  icon: "pan_tool",
                  desc: "Weekly campus prayer walks, intercession circles, and quiet contemplative mornings lifting our schools and world.",
                },
                {
                  title: "Worship",
                  icon: "music_note",
                  desc: "Student-led praise with acoustic guitars, vocal harmonies, and contemplative music that centers our attention on the Lord.",
                },
                {
                  title: "Student Fellowship",
                  icon: "celebration",
                  desc: "Shared potlucks, game nights, campus lawn spikeball, and late-night diner runs where true lifelong friends are formed.",
                },
                {
                  title: "Outreach",
                  icon: "handshake",
                  desc: "Putting love into action by blessing campus service workers, assisting local shelters, and blessing city communities.",
                },
                {
                  title: "Christian Leadership",
                  icon: "military_tech",
                  desc: "Hands-on discipleship, ministry internships, and vocational seminars training moral courage for the marketplace.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs hover:shadow-md transition-all border border-surface-container-high/50 flex flex-col gap-3 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-surface-container group-hover:bg-primary group-hover:text-on-primary flex items-center justify-center text-primary transition-colors">
                    <span className="material-symbols-outlined text-[26px]">
                      {pillar.icon}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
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
        <section className="w-full py-16 bg-[#0F172A] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-secondary-container/20 border border-secondary/30 flex items-center justify-center text-secondary-fixed">
              <span className="material-symbols-outlined text-[30px]">
                favorite
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white max-w-2xl">
              Be Part of the Fellowship. Find genuine community this semester.
            </h2>
            <p className="text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
              Whether you want to join a weekly bible study, become a prayer partner,
              or help lead campus outreach, there is a place reserved just for you.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href="/join-apply"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-secondary text-on-secondary text-sm font-bold hover:bg-secondary-container hover:text-on-secondary-container transition-all shadow-md"
              >
                Apply Now
              </Link>
              <a
                href="https://t.me/ACT_FELLOW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-all border border-white/20"
              >
                <span className="material-symbols-outlined text-[18px]">
                  send
                </span>
                Telegram Group
              </a>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
