import React from "react";

export function SectionSquiggle({
  color = "#9365E8",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 34 14"
      fill="none"
      aria-hidden="true"
      className={`h-3.5 w-8 ${className}`}
    >
      <path
        d="M2 10L7.5 3.5L13 10L18.5 3.5L24 10L29.5 3.5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
