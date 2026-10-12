// Shared UI components

import { type ReactNode } from "react";
import Link from "next/link";

// Section label (e.g. "— Services")
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">
      <span className="inline-block h-px w-5 bg-indigo-600" aria-hidden="true" />
      {children}
    </p>
  );
}

// Section heading
export function SectionHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`text-3xl font-bold text-slate-900 sm:text-4xl ${className}`}>
      {children}
    </h2>
  );
}

// Button variants
interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
}

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  type = "button",
  disabled = false,
  onClick,
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-60 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-700 px-5 py-2.5 text-sm",
    secondary:
      "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-5 py-2.5 text-sm",
    ghost: "text-slate-700 hover:text-slate-900 px-3 py-1.5 text-sm",
  };

  if (href) {
    return (
      <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

// Card
export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-slate-100 bg-white p-6 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

// Chip
export function Chip({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 ${className}`}
    >
      {children}
    </span>
  );
}
