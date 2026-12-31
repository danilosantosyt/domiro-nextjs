"use client";

import { useLayoutEffect, useRef, type ChangeEvent } from "react";

export function ThemeToggle() {
  const transitionTimeout = useRef<number | null>(null);

  useLayoutEffect(() => {
    const darkTheme = window.localStorage.getItem("projectus-tema") === "escuro";
    document.documentElement.dataset.theme = darkTheme ? "dark" : "light";
    const input = document.querySelector<HTMLInputElement>(".tema-toggle__input");
    if (input) {
      input.checked = !darkTheme;
      input.setAttribute("aria-label", darkTheme ? "Tema escuro" : "Tema claro");
    }

    return () => {
      if (transitionTimeout.current !== null) {
        window.clearTimeout(transitionTimeout.current);
      }
    };
  }, []);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const isLightTheme = event.currentTarget.checked;
    const root = document.documentElement;
    root.dataset.theme = isLightTheme ? "light" : "dark";
    window.localStorage.setItem("projectus-tema", isLightTheme ? "claro" : "escuro");
    event.currentTarget.setAttribute(
      "aria-label",
      isLightTheme ? "Tema claro" : "Tema escuro",
    );

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("theme-transitioning");
      void root.offsetWidth;
      root.classList.add("theme-transitioning");

      if (transitionTimeout.current !== null) {
        window.clearTimeout(transitionTimeout.current);
      }

      transitionTimeout.current = window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
        transitionTimeout.current = null;
      }, 360);
    }
  }

  return (
    <div className="controle-tema">
      <label className="tema-toggle">
        <input
          className="tema-toggle__input"
          type="checkbox"
          defaultChecked
          aria-label="Tema claro"
          onChange={handleChange}
        />
        <span className="tema-toggle__trilho" aria-hidden="true" />
      </label>
    </div>
  );
}
