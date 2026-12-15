"use client";

import { useEffect } from "react";

export function PageEffects() {
  useEffect(() => {
    const backToTop = document.getElementById("voltar-topo");
    const updateBackToTop = () => {
      const visible = window.scrollY > 300;
      backToTop?.classList.toggle("visivel", visible);
      backToTop?.setAttribute("aria-hidden", String(!visible));
      if (backToTop) backToTop.tabIndex = visible ? 0 : -1;
    };

    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    };

    backToTop?.addEventListener("click", scrollToTop);
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();

    const targets = document.querySelectorAll<HTMLElement>(
      ".curso, .concursos-prefeitura, .prefeitura-card, #contato, .pagina-curso main > section, .valores-cursos",
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let observer: IntersectionObserver | undefined;

    if (targets.length > 0 && "IntersectionObserver" in window && !reducedMotion) {
      observer = new IntersectionObserver(
        (entries, currentObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visivel");
              currentObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
      );

      document.documentElement.classList.add("revelacoes-ativas");
      targets.forEach((target) => {
        target.classList.add("aparecer-ao-rolar");
        observer?.observe(target);
      });
    }

    return () => {
      backToTop?.removeEventListener("click", scrollToTop);
      window.removeEventListener("scroll", updateBackToTop);
      observer?.disconnect();
      document.documentElement.classList.remove("revelacoes-ativas");
    };
  }, []);

  return (
    <button
      id="voltar-topo"
      type="button"
      aria-label="Voltar ao topo da página"
      aria-hidden="true"
      tabIndex={-1}
    >
      ↑
    </button>
  );
}
