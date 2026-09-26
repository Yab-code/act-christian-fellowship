import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      <div className="w-10 h-10 rounded-xl bg-[#0F172A] flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-105 transition-transform shrink-0">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          fill="none"
          className="w-7 h-7"
        >
          <path
            d="M24 8V38M16 18H32"
            stroke="#F59E0B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M13 34C18 31 30 31 35 34"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-bold tracking-tight text-on-surface text-[17px] font-sans">
            ACT FELLOWSHIP
          </span>
          <span className="text-[9.5px] uppercase tracking-wider font-semibold text-secondary">
            Christian Campus Community
          </span>
        </div>
      )}
    </Link>
  );
}
