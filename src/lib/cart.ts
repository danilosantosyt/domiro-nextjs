const CART_STORAGE_KEY = "projectus-carrinho";
const CART_CHANGE_EVENT = "projectus-carrinho-change";
const EMPTY_CART_SNAPSHOT = "[]";
const SERVER_CART_SNAPSHOT = "__projectus_server_snapshot__";

export function parseCartSlugs(storedCart: string): string[] {
  let parsedCart: unknown;

  try {
    parsedCart = JSON.parse(storedCart);
  } catch {
    throw new Error("Os dados salvos do carrinho estão inválidos.");
  }

  if (
    !Array.isArray(parsedCart) ||
    !parsedCart.every((slug): slug is string => typeof slug === "string")
  ) {
    throw new Error("Os dados salvos do carrinho estão inválidos.");
  }

  return [...new Set(parsedCart)];
}

export function getCartSnapshot(): string {
  return window.localStorage.getItem(CART_STORAGE_KEY) ?? EMPTY_CART_SNAPSHOT;
}

export function getServerCartSnapshot(): string {
  return SERVER_CART_SNAPSHOT;
}

export function isServerCartSnapshot(snapshot: string): boolean {
  return snapshot === SERVER_CART_SNAPSHOT;
}

export function subscribeToCart(onChange: () => void): () => void {
  function handleStorageChange(event: StorageEvent) {
    if (event.key === CART_STORAGE_KEY || event.key === null) onChange();
  }

  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(CART_CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener(CART_CHANGE_EVENT, onChange);
  };
}

function readCartSlugs(): string[] {
  const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
  return storedCart === null ? [] : parseCartSlugs(storedCart);
}

function writeCartSlugs(cartSlugs: string[]): void {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartSlugs));
  window.dispatchEvent(new Event(CART_CHANGE_EVENT));
}

export function addCourseToCart(slug: string): boolean {
  const cartSlugs = readCartSlugs();
  const alreadyAdded = cartSlugs.includes(slug);

  if (!alreadyAdded) {
    writeCartSlugs([...cartSlugs, slug]);
  }

  return !alreadyAdded;
}

export function removeCourseFromCart(slug: string): void {
  const cartSlugs = readCartSlugs();
  writeCartSlugs(cartSlugs.filter((cartSlug) => cartSlug !== slug));
}

export function priceToCents(price: string): number {
  const normalizedPrice = price
    .replace(/^R\$\s*/, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const amount = Number(normalizedPrice);

  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error(`Valor de curso inválido: ${price}`);
  }

  return Math.round(amount * 100);
}

export function formatCents(amount: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(amount / 100);
}
