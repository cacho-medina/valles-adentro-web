import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-extrabold uppercase tracking-[.08em] whitespace-nowrap " +
  "transition-[transform,box-shadow,background-color,color] duration-300 ease-out-soft " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-orange text-ink hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-12px_rgba(240,138,36,.75)] active:translate-y-0",
  outline: "border-[1.5px] border-cream/45 text-cream hover:border-cream hover:bg-cream/5",
  ghost: "text-cream hover:text-sand",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[13px]",
  lg: "min-h-14 px-7 text-[15px]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type LinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function ButtonLink({ variant, size, className, ...props }: LinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}

type BtnProps = ComponentProps<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: BtnProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}
