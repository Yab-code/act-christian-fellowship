import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Merriweather } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ACT Christian Fellowship | Campus Community",
  description:
    "Connecting college students across ACT-affiliated universities through transformative Christian community, vibrant worship, and lifelong discipleship.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${merriweather.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-on-surface">
        {children}
      </body>
    </html>
  );
}
