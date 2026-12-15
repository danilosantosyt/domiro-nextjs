import Link from "next/link";
import type { Metadata } from "next";
import { PageEffects } from "@/components/PageEffects";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Quem somos?",
};

export default function AboutPage() {
  return (
    <div className="pagina-curso pagina-quem-somos">
      <SiteHeader
        title="Quem somos?"
        description="Projectus Concursos"
        shineTitle
      />
      <main>
        <section>
          <h2>Quem somos?</h2>
          <p>Conteúdo desta página será atualizado posteriormente.</p>
          <div className="acoes">
            <Link className="voltar" href="/">
              Voltar aos cursos
            </Link>
          </div>
        </section>
      </main>
      <PageEffects />
    </div>
  );
}
