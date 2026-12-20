"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { logout } from "@/app/actions/auth";
import { useLanguage } from "@/lib/i18n/client";

export type NavLink = { href: string; label: string };

export default function NavbarClient({
  siteName,
  links,
  userLinks,
  loggedIn,
  logoutLabel,
  join,
}: {
  siteName: string;
  links: NavLink[];
  userLinks: NavLink[];
  loggedIn: boolean;
  logoutLabel: string;
  /** The "Join us" call to action, always visible. */
  join: NavLink;
}) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const current = (href: string) =>
    (href === "/" ? pathname === "/" : pathname.startsWith(href)) ? ("page" as const) : undefined;

  // Close the menu on navigation and on Escape; stop the page scrolling under it.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container-site site-header-inner">
        <Logo siteName={siteName} />

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link" aria-current={current(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-1 mr-2">
            {userLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link" aria-current={current(link.href)}>
                {link.label}
              </Link>
            ))}
            {loggedIn && (
              <form action={logout}>
                <button type="submit" className="nav-link cursor-pointer">
                  {logoutLabel}
                </button>
              </form>
            )}
          </div>
          <Link href={join.href} className="nav-join hidden sm:inline-flex" aria-current={current(join.href)}>
            {join.label}
          </Link>
          <button
            type="button"
            className="menu-btn lg:hidden"
            aria-expanded={open}
            aria-controls="menu-sheet"
            onClick={() => setOpen(true)}
          >
            {t("menu")}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-sheet" className="menu-sheet lg:hidden" role="dialog" aria-modal="true" aria-label={t("menu")}>
          <div className="container-site menu-sheet-top">
            <span className="kicker">{siteName}</span>
            <button type="button" className="menu-btn" onClick={() => setOpen(false)} autoFocus>
              {t("close")}
            </button>
          </div>
          <nav className="container-site" aria-label="Mobile">
            <ol>
              {[...links, join].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-current={current(link.href)} onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ol>
            {userLinks.length > 0 && (
            <ul className="menu-sheet-small pb-10">
              {userLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-current={current(link.href)} onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
              {loggedIn && (
                <li>
                  <form action={logout}>
                    <button type="submit" className="!text-[1.15rem]">
                      {logoutLabel}
                    </button>
                  </form>
                </li>
              )}
            </ul>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
