import type { Metadata } from "next";
import { CartContent } from "@/components/CartContent";
import { SiteHeader } from "@/components/SiteHeader";
import { COURSES } from "@/data/courses";

export const metadata: Metadata = {
  title: "Carrinho",
  description: "Revise os cursos selecionados e confira os valores do pedido.",
};

export default function CartPage() {
  const catalog = COURSES.map(
    ({ slug, name, originalPrice, launchPrice }) => ({
      slug,
      name,
      originalPrice,
      launchPrice,
    }),
  );

  return (
    <div className="pagina-carrinho">
      <SiteHeader
        title="Seu carrinho"
        description="Confira sua seleção e prepare-se para dar o próximo passo."
      />
      <main>
        <CartContent catalog={catalog} />
      </main>
    </div>
  );
}
