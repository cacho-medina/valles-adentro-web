import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  cream: "bg-cream text-ink",
  orange: "bg-orange text-ink",
  teal: "bg-teal text-ink",
} as const;

/** Etiqueta con forma de pincelada y letra marker. */
export function BrushLabel({
  children,
  tone = "cream",
  rotate = -2,
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  rotate?: number;
  className?: string;
}) {
  return (
    <span
      className={cn("brush px-[.8em] pt-[.15em] pb-[.05em] leading-tight", tones[tone], className)}
      style={{ rotate: `${rotate}deg` }}
    >
      {children}
    </span>
  );
}
