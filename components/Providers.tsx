"use client";

import React from "react";
import { ThemeProvider } from "@/lib/context/ThemeContext";
import { LanguageProvider } from "@/lib/context/LanguageContext";
import { AuthProvider } from "@/lib/context/AuthContext";
import { CMSProvider } from "@/lib/context/CMSContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <CMSProvider>{children}</CMSProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
