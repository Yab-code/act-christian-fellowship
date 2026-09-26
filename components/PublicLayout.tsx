import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="pt-20 flex-1 flex flex-col">{children}</main>
      <Footer />
    </div>
  );
}
