"use client";

import Link from "next/link";
import Image from "next/image";
import {
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import {
  formatCents,
  getCartSnapshot,
  getServerCartSnapshot,
  isServerCartSnapshot,
  parseCartSlugs,
  priceToCents,
  removeCourseFromCart,
  subscribeToCart,
} from "@/lib/cart";

type CartCourse = {
  slug: string;
  name: string;
  originalPrice: string;
  launchPrice: string;
};

type CartContentProps = {
  catalog: CartCourse[];
};

const COUPON_DISCOUNTS: Readonly<Record<string, number>> = {};

export function CartContent({ catalog }: CartContentProps) {
  const cartSnapshot = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    percent: number;
  } | null>(null);
  const [couponMessage, setCouponMessage] = useState("");
  const [actionError, setActionError] = useState("");

  if (isServerCartSnapshot(cartSnapshot)) {
    return <p className="carrinho-carregando">Carregando seu carrinho...</p>;
  }

  let items: CartCourse[] = [];
  let loadError = "";

  try {
    const catalogBySlug = new Map(
      catalog.map((course) => [course.slug, course]),
    );
    items = parseCartSlugs(cartSnapshot)
      .map((slug) => catalogBySlug.get(slug))
      .filter((course): course is CartCourse => course !== undefined);
  } catch {
    loadError =
      "Não foi possível carregar o carrinho. Os dados salvos no navegador podem estar inválidos.";
  }

  const originalTotal = items.reduce(
    (total, course) => total + priceToCents(course.originalPrice),
    0,
  );
  const subtotal = items.reduce(
    (total, course) => total + priceToCents(course.launchPrice),
    0,
  );
  const courseDiscount = originalTotal - subtotal;
  const couponDiscount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.percent) / 100)
    : 0;
  const total = subtotal - couponDiscount;

  function handleRemove(slug: string) {
    try {
      removeCourseFromCart(slug);
      setActionError("");
    } catch {
      setActionError(
        "Não foi possível remover este curso. Tente novamente.",
      );
    }
  }

  function handleApplyCoupon(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedCode = couponCode.trim().toUpperCase();
    const percent = COUPON_DISCOUNTS[normalizedCode];

    if (!normalizedCode) {
      setCouponMessage("Digite um código de cupom.");
      return;
    }

    if (percent === undefined) {
      setCouponMessage("Este cupom não está disponível no momento.");
      return;
    }

    setAppliedCoupon({ code: normalizedCode, percent });
    setCouponMessage(`Cupom ${normalizedCode} aplicado.`);
  }

  return (
    <div className="carrinho-conteudo">
      {(loadError || actionError) && (
        <p className="mensagem-erro-carrinho" role="alert">
          {loadError || actionError}
        </p>
      )}
      {items.length === 0 ? (
        <section className="carrinho-vazio">
          <Image
            src="/images/shopping-cart-simple.png"
            alt=""
            width={32}
            height={32}
          />
          <h2>Seu carrinho está vazio</h2>
          <p>Explore nossos cursos e adicione sua próxima preparação.</p>
          <Link className="botao-pagamento" href="/">
            Ver cursos
          </Link>
        </section>
      ) : (
        <>
          <div className="carrinho-topo">
            <div>
              <span className="carrinho-etiqueta">Sua seleção</span>
              <h2>
                {items.length} {items.length === 1 ? "curso" : "cursos"} no
                carrinho
              </h2>
            </div>
            <Link className="carrinho-continuar-link" href="/">
              Continuar comprando
            </Link>
          </div>
          <div className="carrinho-layout">
            <div className="carrinho-itens">
              {items.map((course) => (
                <article className="carrinho-item" key={course.slug}>
                  <div className="carrinho-item-icone" aria-hidden="true">
                    ✦
                  </div>
                  <div className="carrinho-item-dados">
                    <span className="carrinho-item-tipo">
                      Curso preparatório
                    </span>
                    <h3>{course.name}</h3>
                    <p className="carrinho-item-desconto">
                      <span>{course.originalPrice}</span>
                      <strong>{course.launchPrice}</strong>
                    </p>
                  </div>
                  <button
                    className="carrinho-remover"
                    type="button"
                    aria-label={`Remover ${course.name} do carrinho`}
                    onClick={() => handleRemove(course.slug)}
                  >
                    Remover
                  </button>
                </article>
              ))}
            </div>
            <aside className="carrinho-resumo" aria-labelledby="resumo-titulo">
              <span className="carrinho-etiqueta">Resumo</span>
              <h2 id="resumo-titulo">Resumo do pedido</h2>
              <form className="carrinho-cupom" onSubmit={handleApplyCoupon}>
                <label htmlFor="codigo-cupom">Adicionar cupom de desconto</label>
                <div className="carrinho-cupom-campo">
                  <input
                    id="codigo-cupom"
                    type="text"
                    value={couponCode}
                    onChange={(event) => setCouponCode(event.target.value)}
                    placeholder="Digite seu cupom"
                    autoComplete="off"
                  />
                  <button type="submit">Aplicar</button>
                </div>
                {couponMessage && (
                  <p
                    className={
                      appliedCoupon
                        ? "carrinho-cupom-sucesso"
                        : "carrinho-cupom-mensagem"
                    }
                    role="status"
                  >
                    {couponMessage}
                  </p>
                )}
              </form>
              <dl className="carrinho-valores">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatCents(originalTotal)}</dd>
                </div>
                <div>
                  <dt>Desconto dos cursos</dt>
                  <dd className="carrinho-valor-desconto">
                    − {formatCents(courseDiscount)}
                  </dd>
                </div>
                {appliedCoupon && (
                  <div>
                    <dt>Cupom ({appliedCoupon.code})</dt>
                    <dd className="carrinho-valor-desconto">
                      − {formatCents(couponDiscount)}
                    </dd>
                  </div>
                )}
                <div className="carrinho-total">
                  <dt>Total</dt>
                  <dd>{formatCents(total)}</dd>
                </div>
              </dl>
              <p className="carrinho-economia">
                Você economiza {formatCents(courseDiscount + couponDiscount)}
              </p>
              <Link className="carrinho-finalizar" href="/#contato">
                Efetuar pagamento
                <span aria-hidden="true">→</span>
              </Link>
              <p className="carrinho-seguranca">
                Revise sua seleção antes de continuar.
              </p>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
