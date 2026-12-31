"use client";

import { useRef, useState, type FormEvent } from "react";

export function RegistrationForm() {
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmationRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (passwordRef.current?.value !== confirmationRef.current?.value) {
      setMessage("As senhas não coincidem.");
      return;
    }

    setMessage(
      "O cadastro ainda não está configurado. Seus dados não foram enviados.",
    );
  }

  return (
    <form className="login-formulario" onSubmit={handleSubmit}>
      <div className="login-campo">
        <label htmlFor="cadastro-nome">Nome completo</label>
        <input
          id="cadastro-nome"
          name="name"
          type="text"
          placeholder="Seu nome"
          autoComplete="name"
          required
        />
      </div>

      <div className="login-campo">
        <label htmlFor="cadastro-email">E-mail</label>
        <input
          id="cadastro-email"
          name="email"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
          required
        />
      </div>

      <div className="login-campo">
        <label htmlFor="cadastro-senha">Senha</label>
        <input
          id="cadastro-senha"
          ref={passwordRef}
          name="password"
          type="password"
          placeholder="Crie uma senha"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </div>

      <div className="login-campo">
        <label htmlFor="cadastro-confirmar-senha">Confirmar senha</label>
        <input
          id="cadastro-confirmar-senha"
          ref={confirmationRef}
          name="passwordConfirmation"
          type="password"
          placeholder="Digite a senha novamente"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </div>

      <button className="login-entrar" type="submit">
        Criar minha conta
        <span aria-hidden="true">→</span>
      </button>

      {message && (
        <p className="login-mensagem" role="status">
          {message}
        </p>
      )}
    </form>
  );
}
