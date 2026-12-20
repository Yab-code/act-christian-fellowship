import { PiArrowUpRightBold, PiEnvelopeSimpleBold, PiInstagramLogo, PiPhoneBold, PiTelegramLogo, PiTiktokLogo } from "react-icons/pi";

function handle(url: string): string {
  const path = url.replace(/^https?:\/\/(www\.)?[^/]+\//, "").replace(/\/$/, "");
  return path.startsWith("@") ? path : `@${path}`;
}

/**
 * Giant link rows: Telegram, Instagram, TikTok, and optionally email and phone.
 * Rows with no value are left out.
 */
export default function SocialLinks({
  telegram,
  instagram,
  tiktok,
  email,
  phone,
  labels,
}: {
  telegram: string;
  instagram: string;
  tiktok: string;
  email?: string;
  phone?: string;
  labels?: { email: string; phone: string };
}) {
  const items = [
    { href: telegram, name: "Telegram", detail: telegram && handle(telegram), Icon: PiTelegramLogo, key: "telegram", external: true },
    { href: instagram, name: "Instagram", detail: instagram && handle(instagram), Icon: PiInstagramLogo, key: "instagram", external: true },
    { href: tiktok, name: "TikTok", detail: tiktok && handle(tiktok), Icon: PiTiktokLogo, key: "tiktok", external: true },
    { href: email && `mailto:${email}`, name: labels?.email ?? "Email", detail: email, Icon: PiEnvelopeSimpleBold, key: "email", external: false },
    {
      href: phone && `tel:${phone.replace(/[^\d+]/g, "")}`,
      name: labels?.phone ?? "Phone",
      detail: phone,
      Icon: PiPhoneBold,
      key: "phone",
      external: false,
    },
  ].filter((item) => item.href);

  return (
    <ul className="big-links">
      {items.map(({ href, name, detail, Icon, key, external }) => (
        <li key={key}>
          <a
            href={href}
            className={`bl-${key}`}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <Icon className="bl-icon" aria-hidden="true" />
            <span className="bl-name display">{name}</span>
            <span className="bl-handle">{detail}</span>
            <PiArrowUpRightBold className="bl-arrow" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
