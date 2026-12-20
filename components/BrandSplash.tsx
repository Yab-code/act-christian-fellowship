"use client";

import { useEffect, useState } from "react";
import { LogoMarkLayered } from "./LogoMark";

// Plays the logo animation on the first page load of a browser session.
// The inline script in app/layout.tsx marks <html data-splash="seen"> before
// paint on later loads, and CSS hides the splash so it never flashes.
export const SPLASH_KEY = "act_splash_seen";

export default function BrandSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (document.documentElement.dataset.splash === "seen") {
      const skip = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(skip);
    }
    try {
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // Storage blocked: the splash simply plays on every load.
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setVisible(false), reduced ? 900 : 2700);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="brand-splash" aria-hidden="true">
      <LogoMarkLayered className="brand-splash-logo" />
    </div>
  );
}
