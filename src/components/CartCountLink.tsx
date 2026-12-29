"use client";

import Link from "next/link";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import {
  getCartSnapshot,
  getServerCartSnapshot,
  isServerCartSnapshot,
  parseCartSlugs,
  subscribeToCart,
} from "@/lib/cart";

export function CartCountLink() {
  const cartSnapshot = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
  let itemCount: number | null = null;
  let hasError = false;

  if (!isServerCartSnapshot(cartSnapshot)) {
    try {
      itemCount = parseCartSlugs(cartSnapshot).length;
    } catch {
      hasError = true;
    }
  }

  const label = hasError
    ? "Carrinho; não foi possível carregar a quantidade de itens"
    : itemCount === null
      ? "Carrinho"
      : `Carrinho, ${itemCount} ${itemCount === 1 ? "item" : "itens"}`;

  return (
    <Link
      className="link-carrinho-com-contador"
      href="/carrinho"
      aria-label={label}
    >
      <Image
        className="icone-carrinho-nav"
        src="/images/shopping-cart-simple.png"
        alt=""
        width={32}
        height={32}
      />
      <span>Carrinho</span>
      {(hasError || (itemCount !== null && itemCount > 0)) && (
        <span
          className={
            hasError
              ? "carrinho-contador carrinho-contador-erro"
              : "carrinho-contador"
          }
          aria-hidden="true"
        >
          {hasError ? "!" : itemCount}
        </span>
      )}
    </Link>
  );
}
