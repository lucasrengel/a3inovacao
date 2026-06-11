/* eslint-disable react-refresh/only-export-components -- shared UI primitives + helpers barrel */
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export type Tone = "brand" | "success" | "warning" | "danger" | "info" | "neutral";

const toneSoft: Record<Tone, string> = {
  brand: "bg-brand-50 text-brand-700 ring-brand-200",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  warning: "bg-amber-50 text-amber-700 ring-amber-200",
  danger: "bg-rose-50 text-rose-700 ring-rose-200",
  info: "bg-sky-50 text-sky-700 ring-sky-200",
  neutral: "bg-slate-100 text-slate-600 ring-slate-200",
};

const toneSolid: Record<Tone, string> = {
  brand: "bg-brand-600 text-white",
  success: "bg-emerald-500 text-white",
  warning: "bg-amber-500 text-white",
  danger: "bg-rose-500 text-white",
  info: "bg-sky-500 text-white",
  neutral: "bg-slate-700 text-white",
};

/* ------------------------------------------------------------------ */
/*  Button                                                             */
/* ------------------------------------------------------------------ */
type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "dark";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  block?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-500 active:scale-[.98]",
  secondary:
    "bg-white text-brand-700 ring-1 ring-slate-200 shadow-sm hover:ring-brand-300 hover:text-brand-800 active:scale-[.98]",
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  outline:
    "ring-1 ring-inset ring-slate-300 text-slate-700 hover:bg-slate-50 active:scale-[.98]",
  dark: "bg-slate-900 text-white hover:bg-slate-800 active:scale-[.98]",
};

const sizeClasses = {
  sm: "h-9 px-3.5 text-sm gap-1.5 rounded-xl",
  md: "h-11 px-5 text-sm gap-2 rounded-2xl",
  lg: "h-12 px-6 text-base gap-2 rounded-2xl",
};

export function Button({
  variant = "primary",
  size = "md",
  icon: Icon,
  iconRight: IconRight,
  block,
  className,
  children,
  ...rest
}: ButtonProps) {
  const iconSize = size === "sm" ? 16 : 18;
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2",
        variantClasses[variant],
        sizeClasses[size],
        block && "w-full",
        className,
      )}
      {...rest}
    >
      {Icon && <Icon size={iconSize} />}
      {children}
      {IconRight && <IconRight size={iconSize} />}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */
interface CardProps {
  children: ReactNode;
  className?: string;
  /** subtle hover lift */
  interactive?: boolean;
}

export function Card({ children, className, interactive }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl bg-white ring-1 ring-slate-200/70 shadow-sm",
        interactive && "transition-all duration-300 hover:shadow-xl hover:ring-brand-200 hover:-translate-y-0.5",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Badge                                                              */
/* ------------------------------------------------------------------ */
export function Badge({
  children,
  tone = "neutral",
  solid,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  solid?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        solid ? toneSolid[tone] : cn("ring-1 ring-inset", toneSoft[tone]),
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  IconBadge                                                          */
/* ------------------------------------------------------------------ */
export function IconBadge({
  icon: Icon,
  tone = "brand",
  className,
  size = 22,
}: {
  icon: LucideIcon;
  tone?: Tone;
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-2xl ring-1 ring-inset",
        toneSoft[tone],
        className ?? "h-11 w-11",
      )}
    >
      <Icon size={size} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  ProgressBar                                                        */
/* ------------------------------------------------------------------ */
export function ProgressBar({
  value,
  className,
  barClassName,
  height = "h-2.5",
}: {
  value: number;
  className?: string;
  barClassName?: string;
  height?: string;
}) {
  return (
    <div className={cn("w-full overflow-hidden rounded-full bg-slate-100", height, className)}>
      <div
        className={cn(
          "h-full rounded-full bg-gradient-to-r from-brand-500 to-indigo-500 transition-[width] duration-700 ease-out",
          barClassName,
        )}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SectionHeader                                                      */
/* ------------------------------------------------------------------ */
export function SectionHeader({
  title,
  subtitle,
  action,
  className,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div>
        <h3 className="text-lg font-bold tracking-tight text-slate-900">{title}</h3>
        {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
