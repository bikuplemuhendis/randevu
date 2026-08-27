import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "line" | "danger" | "soft";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-fg shadow-[var(--k-shadow)] hover:opacity-95",
  ghost: "bg-transparent text-ink hover:bg-muted",
  line: "bg-transparent text-ink border border-line-strong hover:bg-muted",
  danger: "bg-danger text-accent-fg",
  soft: "bg-accent-soft text-accent",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  icon?: ReactNode;
};

export function Button({
  className,
  variant = "primary",
  icon,
  children,
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={cn(
        "k-press inline-flex min-h-12 items-center justify-center gap-2 rounded-k px-5 text-[0.95rem] font-medium",
        variants[variant],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
