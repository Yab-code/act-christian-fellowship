import Link from "next/link";
import { PiInstagramLogo, PiTelegramLogo, PiTiktokLogo } from "react-icons/pi";
import LogoMark from "./LogoMark";
import { getContent } from "@/lib/content";
import { getT } from "@/lib/i18n/server";
import { MAPS_URL } from "@/lib/monday";

export default async function Footer() {
  const [c, t] = await Promise.all([getContent(), getT()]);
  const socials = [
    { href: c("contact.telegram_url"), label: "Telegram", Icon: PiTelegramLogo },
    { href: c("contact.instagram_url"), label: "Instagram", Icon: PiInstagramLogo },
    { href: c("contact.tiktok_url"), label: "TikTok", Icon: PiTiktokLogo },
  ].filter((s) => s.href);
  const email = c("contact.email");

  return (
    <footer className="site-footer mt-auto">
      <div className="container-site">
        <Link href="/" className="footer-word" aria-label={c("site.name")}>
          <LogoMark id="footer-logo" className="site-logo-mark" />
          <span className="display">{c("site.name")}</span>
        </Link>

        <div className="footer-cols">
          <div>
            <h2 className="kicker">{t("visit_us")}</h2>
            <p className="font-bold text-[#fbf5e6]">{t("every_monday")}</p>
            <p className="text-sm">{c("meeting.time")}</p>
            <p className="mt-3 text-sm whitespace-pre-line">{c("contact.location")}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm underline underline-offset-4">
              {t("directions")} ↗
            </a>
          </div>

          <div>
            <h2 className="kicker">{t("explore")}</h2>
            <ul className="text-sm">
              <li><Link href="/join">{t("nav_join")}</Link></li>
              <li><Link href="/about">{t("nav_about")}</Link></li>
              <li><Link href="/articles">{t("nav_articles")}</Link></li>
              <li><Link href="/pray">{t("nav_pray")}</Link></li>
              <li><Link href="/contact">{t("nav_contact")}</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="kicker">{t("follow_us")}</h2>
            <ul className="text-sm">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                    <Icon className="text-lg" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer-base">
          <p>© {new Date().getFullYear()} {c("site.name")}</p>
          <p>{t("under_evasue")}</p>
        </div>
      </div>
    </footer>
  );
}
