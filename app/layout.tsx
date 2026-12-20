import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Montserrat } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { getLanguage } from "@/lib/i18n/server";
import { getContent } from "@/lib/content";
import { SPLASH_KEY } from "@/components/BrandSplash";

// Archivo: variable weight and width, stretched wide for poster headlines.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

// Instrument Serif italic: scripture and small editorial accents.
const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

// Montserrat: only for the logo wordmark in the loading animation.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Runs before paint: skips the splash after the first load of a session.
const EARLY_SCRIPT = `try{var d=document.documentElement;if(sessionStorage.getItem("${SPLASH_KEY}"))d.dataset.splash="seen"}catch(e){}`;

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: { default: c("site.name"), template: `%s | ${c("site.name")}` },
    description: c("site.tagline"),
    icons: {
      icon: [{ url: "/favicon.ico" }, { url: "/favicon.png", type: "image/png" }],
      apple: [{ url: "/images/logo-bg-07.png" }],
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const language = await getLanguage();

  return (
    <html
      lang={language}
      suppressHydrationWarning
      className={`${archivo.variable} ${instrumentSerif.variable} ${montserrat.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: EARLY_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <Providers language={language}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
