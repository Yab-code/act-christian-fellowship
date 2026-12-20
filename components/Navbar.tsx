import { getCurrentUser } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { getT } from "@/lib/i18n/server";
import { ACCOUNTS_ENABLED } from "@/lib/features";
import NavbarClient, { type NavLink } from "./NavbarClient";

export default async function Navbar() {
  const [user, c, t] = await Promise.all([
    ACCOUNTS_ENABLED ? getCurrentUser() : null,
    getContent(),
    getT(),
  ]);

  const links: NavLink[] = [
    { href: "/", label: t("nav_home") },
    { href: "/articles", label: t("nav_articles") },
    { href: "/pray", label: t("nav_pray") },
    { href: "/about", label: t("nav_about") },
    { href: "/contact", label: t("nav_contact") },
  ];

  const role = user?.profile.role;
  const userLinks: NavLink[] = !ACCOUNTS_ENABLED
    ? []
    : user
    ? [
        { href: "/write", label: t("nav_write") },
        ...(role === "prayer_team" || role === "admin"
          ? [{ href: "/prayer-team", label: t("nav_prayer_team") }]
          : []),
        ...(role === "admin" ? [{ href: "/admin", label: t("nav_admin") }] : []),
        { href: "/account", label: t("nav_account") },
      ]
    : [
        { href: "/login", label: t("nav_login") },
        { href: "/signup", label: t("nav_signup") },
      ];

  return (
    <NavbarClient
      siteName={c("site.name")}
      links={links}
      userLinks={userLinks}
      loggedIn={Boolean(user)}
      logoutLabel={t("nav_logout")}
      join={{ href: "/join", label: t("nav_join") }}
    />
  );
}
