import React from "react";
import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low border-t border-surface-container-high/60 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Logo />
            <p className="text-body-sm text-on-surface-variant max-w-md leading-relaxed">
              Connecting students from ACT-affiliated universities in vibrant faith,
              authentic community, and servant leadership. A warm collegiate space to
              grow spiritually and academically together.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-label-sm font-medium transition-colors border border-surface-container-high/60"
                href="https://t.me/ACT_FELLOW"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  send
                </span>
                Join us on Telegram
              </a>
              <div className="flex items-center gap-1.5">
                <a
                  aria-label="Telegram"
                  className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                  href="https://t.me/ACT_FELLOW"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    chat
                  </span>
                </a>
                <a
                  aria-label="Email"
                  className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                  href="mailto:contact@actfellowship.org"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    mail
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-label-md font-bold uppercase tracking-wider text-on-surface">
              Quick Links
            </span>
            <ul className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
              <li>
                <Link
                  className="hover:text-secondary transition-colors"
                  href="/"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-secondary transition-colors"
                  href="/about"
                >
                  About &amp; Mission
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-secondary transition-colors"
                  href="/events"
                >
                  Events &amp; Gatherings
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-secondary transition-colors"
                  href="/bible-prayer"
                >
                  Bible Study Materials
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-secondary transition-colors"
                  href="/bible-prayer"
                >
                  Prayer Requests
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-secondary transition-colors"
                  href="/join-apply"
                >
                  Join Fellowship
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-secondary transition-colors"
                  href="/contact"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Locations */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-label-md font-bold uppercase tracking-wider text-on-surface">
              Contact &amp; Gatherings
            </span>
            <ul className="flex flex-col gap-3 text-body-sm text-on-surface-variant">
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0 mt-0.5">
                  mail
                </span>
                <a
                  className="hover:text-on-surface transition-colors"
                  href="mailto:contact@actfellowship.org"
                >
                  contact@actfellowship.org
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0">
                  call
                </span>
                <a
                  className="hover:text-on-surface transition-colors"
                  href="tel:5553492821"
                >
                  (555) 349-2821
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0 mt-0.5">
                  location_on
                </span>
                <span>
                  Student Union &amp; Campus Chapels across ACT Universities
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0">
                  forum
                </span>
                <a
                  className="text-secondary font-semibold hover:underline"
                  href="https://t.me/ACT_FELLOW"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  t.me/ACT_FELLOW
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="mt-10 pt-6 border-t border-surface-container-high/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-label-sm text-on-surface-variant">
          <p>© {new Date().getFullYear()} ACT Christian Fellowship. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link className="hover:text-on-surface transition-colors" href="/contact">
              Privacy Policy
            </Link>
            <Link className="hover:text-on-surface transition-colors" href="/contact">
              Terms of Service
            </Link>
            <Link className="hover:text-on-surface transition-colors" href="/join-apply">
              Campus Chapters
            </Link>
            <Link className="hover:text-secondary font-semibold transition-colors" href="/admin">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
