import Image from "next/image";
import logo from "@/assets/brand/logo.png";
import { cn } from "@/lib/cn";

export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={logo}
      alt="Valle Adentro"
      priority={priority}
      sizes="140px"
      className={cn("h-[52px] w-auto", className)}
    />
  );
}
