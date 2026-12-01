import { SiteHeader } from "@/components/layout/SiteHeader";
import { FloatingInscribirme } from "@/components/layout/FloatingInscribirme";

export default function SitioLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <main id="contenido">{children}</main>
      <FloatingInscribirme />
    </>
  );
}
