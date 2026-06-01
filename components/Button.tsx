"use client";

import Link from "next/link";
import { type ReactNode } from "react";

type ButtonVariant = "primary" | "ghost" | "text";

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center px-7 py-3 rounded-sm bg-ink-blue text-linen font-sans text-sm font-medium tracking-wide transition-all duration-300 hover:bg-deep-turquoise hover:shadow-md",
  ghost:
    "inline-flex items-center justify-center px-7 py-3 rounded-sm border border-ink-blue text-ink-blue font-sans text-sm font-medium tracking-wide transition-all duration-300 hover:bg-ink-blue hover:text-linen",
  text:
    "inline-flex items-center gap-1.5 text-deep-turquoise font-sans text-sm font-medium transition-opacity duration-200 hover:opacity-70 group",
};

export default function Button({
  variant = "primary",
  href,
  onClick,
  children,
  className = "",
  type = "button",
  disabled,
}: ButtonProps) {
  const styles = `${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles} disabled={disabled}>
      {children}
    </button>
  );
}
