"use client";

import React from "react";
import Link from "next/link";
import { MdSend, MdChat, MdMail, MdCall, MdLocationOn } from "react-icons/md";
import { FaTelegram } from "react-icons/fa6";
import Logo from "./Logo";
import ThemeLanguageToggle from "./ThemeLanguageToggle";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useCMS } from "@/lib/context/CMSContext";

export default function Footer() {
  const { t, language } = useLanguage();
  const isAmh = language === "am";
  const { getSectionData } = useCMS();
  const siteGlobal = getSectionData("site_global");

  return (
    <footer className="w-full bg-surface-container-low border-t border-surface-container-high/60 mt-auto transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Logo />
            <p className="text-body-sm text-on-surface-variant max-w-md leading-relaxed">
              {isAmh ? siteGlobal.taglineAm : siteGlobal.taglineEn}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-label-sm font-medium transition-colors border border-surface-container-high/60"
                href={siteGlobal.telegramUrl || "https://t.me/ACT_FELLOW"}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MdSend className="text-[16px] text-secondary" />
                {isAmh ? "በቴሌግራም ይቀላቀሉን" : "Join us on Telegram"}
              </a>
              <div className="flex items-center gap-1.5">
                <a
                  aria-label="Telegram"
                  className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                  href={siteGlobal.telegramUrl || "https://t.me/ACT_FELLOW"}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MdChat className="text-[18px]" />
                </a>
                <a
                  aria-label="Email"
                  className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                  href={`mailto:${siteGlobal.email || "contact@actfellowship.org"}`}
                >
                  <MdMail className="text-[18px]" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-label-md font-bold uppercase tracking-wider text-on-surface">
              {t("footer_quick_links")}
            </span>
            <ul className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
              <li>
                <Link className="hover:text-secondary transition-colors" href="/">
                  {t("nav_home")}
                </Link>
              </li>
              <li>
                <Link className="hover:text-secondary transition-colors" href="/about">
                  {t("nav_about")}
                </Link>
              </li>
              <li>
                <Link className="hover:text-secondary transition-colors" href="/events">
                  {t("nav_events")}
                </Link>
              </li>
              <li>
                <Link className="hover:text-secondary transition-colors" href="/bible-prayer">
                  {t("nav_bible_prayer")}
                </Link>
              </li>
              <li>
                <Link className="hover:text-secondary transition-colors" href="/join-apply">
                  {t("nav_join")}
                </Link>
              </li>
              <li>
                <Link className="hover:text-secondary transition-colors" href="/contact">
                  {t("nav_contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Locations */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-label-md font-bold uppercase tracking-wider text-on-surface">
              {t("footer_connect")}
            </span>
            <ul className="flex flex-col gap-3 text-body-sm text-on-surface-variant">
              <li className="flex items-start gap-2.5">
                <MdMail className="text-[20px] text-secondary shrink-0 mt-0.5" />
                <a
                  className="hover:text-on-surface transition-colors"
                  href={`mailto:${siteGlobal.email || "contact@actfellowship.org"}`}
                >
                  {siteGlobal.email || "contact@actfellowship.org"}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MdCall className="text-[20px] text-secondary shrink-0" />
                <a
                  className="hover:text-on-surface transition-colors"
                  href={`tel:${(siteGlobal.phone || "5553492821").replace(/[^0-9]/g, "")}`}
                >
                  {siteGlobal.phone || "(555) 349-2821"}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MdLocationOn className="text-[20px] text-secondary shrink-0 mt-0.5" />
                <span>
                  {isAmh ? siteGlobal.locationAm : siteGlobal.locationEn}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaTelegram className="text-[18px] text-secondary shrink-0" />
                <a
                  className="text-secondary font-semibold hover:underline"
                  href={siteGlobal.telegramUrl || "https://t.me/ACT_FELLOW"}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {siteGlobal.telegramChannelTag || "t.me/ACT_FELLOW"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="mt-10 pt-6 border-t border-surface-container-high/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-label-sm text-on-surface-variant">
          <p>© {new Date().getFullYear()} {isAmh ? siteGlobal.copyrightAm : siteGlobal.copyrightEn}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <ThemeLanguageToggle compact />
            <Link className="hover:text-secondary font-semibold transition-colors" href="/admin">
              {t("nav_admin_console")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
