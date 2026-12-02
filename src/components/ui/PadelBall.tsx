import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** Pelota de pádel en SVG (lima con costura blanca). */
export function PadelBall({
  className,
  title,
  style,
}: {
  className?: string;
  title?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("shrink-0", className)}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <radialGradient id="pb-g" cx="36%" cy="30%" r="75%">
          <stop offset="0" stopColor="#F6FF8A" />
          <stop offset=".55" stopColor="#E8F24A" />
          <stop offset="1" stopColor="#B9C51E" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#pb-g)" />
      <path
        d="M8.5 14c9 6 12 14 12 18s-3 12-12 18"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M55.5 14c-9 6-12 14-12 18s3 12 12 18"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
