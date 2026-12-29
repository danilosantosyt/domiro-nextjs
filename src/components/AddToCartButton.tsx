"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { addCourseToCart } from "@/lib/cart";

type AddToCartButtonProps = {
  slug: string;
  courseName: string;
};

export function AddToCartButton({
  slug,
  courseName,
}: AddToCartButtonProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [wasAlreadyAdded, setWasAlreadyAdded] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isDialogOpen) return;

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDialogOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
      if (!focusableElements?.length) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      if (previouslyFocusedElement?.isConnected) {
        previouslyFocusedElement.focus();
      }
    };
  }, [isDialogOpen]);

  function handleAddToCart() {
    try {
      setWasAlreadyAdded(!addCourseToCart(slug));
      setErrorMessage("");
      setIsDialogOpen(true);
    } catch {
      setErrorMessage(
        "Não foi possível salvar o curso no carrinho. Verifique o armazenamento do navegador e tente novamente.",
      );
    }
  }

  return (
    <>
      <button
        className="botao-pagamento"
        type="button"
        onClick={handleAddToCart}
      >
        Adicionar ao carrinho
      </button>
      {errorMessage && (
        <p className="mensagem-erro-carrinho" role="alert">
          {errorMessage}
        </p>
      )}
      {isDialogOpen &&
        createPortal(
          <div
            className="modal-carrinho-overlay"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setIsDialogOpen(false);
              }
            }}
          >
            <section
              ref={dialogRef}
              className="modal-carrinho"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-carrinho-titulo"
            >
              <button
                ref={closeButtonRef}
                className="modal-carrinho-fechar"
                type="button"
                aria-label="Fechar confirmação"
                onClick={() => setIsDialogOpen(false)}
              >
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 16 16"
                >
                  <path d="m4 4 8 8m0-8-8 8" />
                </svg>
              </button>
              <span className="modal-carrinho-selo" aria-hidden="true">
                ✓
              </span>
              <h2 id="modal-carrinho-titulo">
                {wasAlreadyAdded
                  ? "Este curso já está no carrinho"
                  : "Curso adicionado ao carrinho"}
              </h2>
              <p>
                {courseName}{" "}
                {wasAlreadyAdded
                  ? "continua disponível no seu carrinho."
                  : "foi salvo no seu carrinho."}
              </p>
              <div className="modal-carrinho-acoes">
                <Link
                  className="modal-carrinho-continuar"
                  href="/"
                >
                  Continuar comprando
                </Link>
                <Link className="modal-carrinho-pagamento" href="/carrinho">
                  Prosseguir para o pagamento
                </Link>
              </div>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}
