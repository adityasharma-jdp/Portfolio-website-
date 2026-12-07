import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ButtonVariant = "primary" | "outline" | "dark" | "text" | "circle";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children?: React.ReactNode;
  ariaLabel?: string;
}

interface ActionButtonProps extends BaseProps {
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-xl bg-[#9365E8] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7D4CE0] active:translate-y-0 active:scale-[0.98]",
  dark:
    "inline-flex items-center justify-center gap-2 rounded-xl bg-[#111111] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2A2A2A] active:scale-[0.98]",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-xl border border-[#111111] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-white active:scale-[0.98]",
  text:
    "group inline-flex items-center gap-2 text-sm font-semibold text-[#111111] transition-colors hover:text-[#9365E8]",
  circle:
    "group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#9365E8] text-white transition-all duration-200 hover:scale-105 hover:bg-[#7D4CE0] active:scale-95",
};

export function PortfolioButton({
  variant = "primary",
  className = "",
  children,
  onClick,
  type = "button",
  ariaLabel,
}: ActionButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children ?? (variant === "circle" ? <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /> : null)}
    </button>
  );
}

export function PortfolioLink({
  href,
  external = false,
  variant = "primary",
  className = "",
  children,
  ariaLabel,
}: LinkButtonProps) {
  const classes = `${VARIANT_CLASSES[variant]} ${className}`;
  const content =
    children ??
    (variant === "circle" ? (
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    ) : null);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {content}
    </Link>
  );
}
