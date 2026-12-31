import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { RegistrationForm } from "@/components/RegistrationForm";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "Cadastro",
  description: "Crie sua conta na Projectus Concursos.",
};

const registrationBenefits = [
  "Conteúdo organizado por disciplina",
  "Revisões e questões comentadas",
  "Acompanhamento da preparação",
  "Orientação para o concurso",
];

export default function RegistrationPage() {
  return (
    <main className="pagina-login">
      <aside className="login-apresentacao">
        <Link
          className="login-marca"
          href="/"
          aria-label="Projectus Concursos — início"
        >
          <Image
            src="/images/project-concursos-icone.png"
            alt=""
            width={48}
            height={48}
          />
          <span>
            <strong>Projectus</strong>
            <small>Concursos</small>
          </span>
        </Link>

        <div className="login-apresentacao-texto">
          <span className="login-etiqueta">SUA PRÓXIMA CONQUISTA</span>
          <h1>Prepare-se para chegar mais longe.</h1>
          <p>
            Crie sua conta e dê o próximo passo rumo ao seu objetivo.
          </p>
          <ul className="login-beneficios">
            {registrationBenefits.map((benefit) => (
              <li key={benefit}>
                <span aria-hidden="true">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <p className="login-assinatura">
          Preparação com propósito. Conquistas com dedicação.
        </p>
        <div className="login-luz-decorativa" aria-hidden="true" />
      </aside>

      <section className="login-area" aria-labelledby="cadastro-titulo">
        <div className="login-acoes-topo">
          <Link className="login-voltar" href="/login">
            ← <span>Voltar ao login</span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="login-cartao">
          <Image
            className="login-logo-cartao"
            src="/images/project-concursos-icone.png"
            alt=""
            width={52}
            height={52}
          />
          <span className="login-cartao-etiqueta">NOVA CONTA</span>
          <h2 id="cadastro-titulo">Faça seu cadastro</h2>
          <p className="login-introducao">
            Preencha seus dados para criar sua conta. A senha deve ter ao menos
            8 caracteres.
          </p>

          <RegistrationForm />

          <p className="login-ajuda">
            Já possui uma conta? <Link href="/login">Entrar</Link>
          </p>
        </div>

        <p className="login-rodape">© Projectus Concursos</p>
      </section>
    </main>
  );
}
