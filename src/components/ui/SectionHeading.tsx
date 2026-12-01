import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  children,
  id,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  children: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {eyebrow && <span className="caps text-teal">{eyebrow}</span>}
      <Tag id={id} className="h-display text-[clamp(2rem,5vw,2.75rem)] leading-[.95]">
        {children}
      </Tag>
    </div>
  );
}
