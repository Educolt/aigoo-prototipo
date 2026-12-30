import { Experience } from "@/components/Experience";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StoreSection } from "@/components/StoreSection";
import { VipProvider, VipSection } from "@/components/Vip";

export default function Home() {
  return (
    <VipProvider>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <h1 className="sr-only">Aigoo! Asian: a 1ª konbini asiática do Vale do Paraíba, com lámen na hora, em breve em Jacareí (SP)</h1>
        <Experience />
        <StoreSection />
        <VipSection />
      </main>
      <SiteFooter />
    </VipProvider>
  );
}
