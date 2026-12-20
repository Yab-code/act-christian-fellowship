import Link from "next/link";
import LogoMark from "./LogoMark";

export default function Logo({ siteName }: { siteName: string }) {
  return (
    <Link href="/" className="site-logo" aria-label={siteName}>
      <LogoMark id="nav-logo" className="site-logo-mark" />
      <span className="site-logo-name">{siteName}</span>
    </Link>
  );
}
