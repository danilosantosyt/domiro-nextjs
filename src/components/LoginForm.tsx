"use client";

import { useRef, useState } from "react";

export function LoginForm() {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [message, setMessage] = useState("");

  function handleLoginAttempt() {
    if (!emailRef.current?.reportValidity()) return;
    if (!passwordRef.current?.reportValidity()) return;

    setMessage(
      "A autenticação ainda não foi configurada. Seus dados não foram enviados.",
    );
  }

  return (
    <div className="login-formulario">
      <div className="login-campo">
        <label htmlFor="login-email">E-mail</label>
        <input
          id="login-email"
          ref={emailRef}
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="username"
          required
        />
      </div>

      <div className="login-campo">
        <label htmlFor="login-senha">Senha</label>
        <span className="login-senha-campo">
          <input
            id="login-senha"
            ref={passwordRef}
            type={isPasswordVisible ? "text" : "password"}
            placeholder="Digite sua senha"
            autoComplete="current-password"
            required
          />
          <button
            className="login-mostrar-senha"
            type="button"
            aria-label={isPasswordVisible ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={isPasswordVisible}
            onClick={() => setIsPasswordVisible((visible) => !visible)}
          >
            {isPasswordVisible ? (
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a15.7 15.7 0 0 1-3.1 3.8M6.2 6.2C3.9 7.8 3 12 3 12s3.5 7 9 7c1.2 0 2.3-.3 3.3-.8"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            )}
          </button>
        </span>
      </div>

      <button
        className="login-entrar"
        type="button"
        onClick={handleLoginAttempt}
      >
        Entrar na minha conta
        <span aria-hidden="true">→</span>
      </button>

      {message && (
        <p className="login-mensagem" role="status">
          {message}
        </p>
      )}
    </div>
  );
}
