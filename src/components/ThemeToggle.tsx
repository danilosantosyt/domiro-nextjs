"use client";

import { useEffect, type ChangeEvent } from "react";

export function ThemeToggle() {
  useEffect(() => {
    const darkTheme = window.localStorage.getItem("projectus-tema") === "escuro";
    document.documentElement.dataset.theme = darkTheme ? "dark" : "light";
    const input = document.querySelector<HTMLInputElement>(".tema-toggle__input");
    if (input) {
      input.checked = !darkTheme;
      input.setAttribute("aria-label", darkTheme ? "Tema escuro" : "Tema claro");
    }
  }, []);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const isLightTheme = event.currentTarget.checked;
    document.documentElement.dataset.theme = isLightTheme ? "light" : "dark";
    window.localStorage.setItem("projectus-tema", isLightTheme ? "claro" : "escuro");
    event.currentTarget.setAttribute(
      "aria-label",
      isLightTheme ? "Tema claro" : "Tema escuro",
    );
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
