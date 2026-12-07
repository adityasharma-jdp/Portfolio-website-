"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export function CircularStamp({
  text = "EXPLORE WORK • AADITYA SHARMA • ",
  onClick,
  href,
  size = "md",
  ariaLabel = "Explore projects",
}: {
  text?: string;
  onClick?: () => void;
  href?: string;
  size?: "sm" | "md";
  ariaLabel?: string;
}) {
  const dim = size === "sm" ? "h-24 w-24" : "h-28 w-28";
  const inner = (
    <span className={`group relative inline-flex ${dim} items-center justify-center`}>
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="h-full w-full animate-[spin_18s_linear_infinite] text-[#111111]"
      >
        <defs>
          <path
            id={`circlePath-${text.slice(0, 6).replace(/\W/g, "")}`}
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <text
          fill="currentColor"
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="2.2"
        >
          <textPath href={`#circlePath-${text.slice(0, 6).replace(/\W/g, "")}`}>
            {text}
          </textPath>
        </text>
      </svg>

      <span className="absolute flex h-11 w-11 items-center justify-center rounded-full bg-[#9365E8] text-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#7D4CE0]">
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </span>
  );

  if (href) {
    return (
      <a href={href} aria-label={ariaLabel} className="inline-block">
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-block"
    >
      {inner}
    </button>
  );
}
