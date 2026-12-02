import Image from "next/image";
import logo from "@/assets/brand/logo.png";
import { cn } from "@/lib/cn";

/** `eager`: el logo está siempre arriba de todo, se carga sin esperar. */
export function Logo({ className, eager }: { className?: string; eager?: boolean }) {
  return (
    <Image
      src={logo}
      alt="Valle Adentro"
      loading={eager ? "eager" : undefined}
      sizes="140px"
      className={cn("h-[52px] w-auto", className)}
    />
  );
}
