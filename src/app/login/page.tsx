import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "Login",
  description: "Acesse sua área de aluno da Projectus Concursos.",
};

const loginBenefits = [
  "Conteúdo organizado por disciplina",
  "Revisões e questões comentadas",
  "Acompanhamento da preparação",
  "Orientação para o concurso",
];

export default function LoginPage() {
  return (
    <main className="pagina-login">
      <aside className="login-apresentacao">
        <Link className="login-marca" href="/" aria-label="Projectus Concursos — início">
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
            Entre na sua área de aluno e continue avançando rumo ao seu objetivo.
          </p>
          <ul className="login-beneficios">
            {loginBenefits.map((benefit) => (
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

      <section className="login-area" aria-labelledby="login-titulo">
        <div className="login-acoes-topo">
          <Link className="login-voltar" href="/">
            ← <span>Voltar ao site</span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="login-conteudo">
          <div className="login-cartao">
            <Image
              className="login-logo-cartao"
              src="/images/project-concursos-icone.png"
              alt=""
              width={52}
              height={52}
            />
            <span className="login-cartao-etiqueta">ÁREA DO ALUNO</span>
            <h2 id="login-titulo">Bem-vindo de volta</h2>
            <p className="login-introducao">
              Acesse sua conta para continuar sua preparação.
            </p>

            <LoginForm />

            <p className="login-ajuda">
              Ainda não possui uma conta?{" "}
              <Link href="/cadastro">Fazer cadastro</Link>
            </p>
          </div>

          <Link className="login-link-cursos" href="/">
            <span>Ainda não conhece nossos cursos?</span>
            <strong>
              Explore as opções <span aria-hidden="true">→</span>
            </strong>
          </Link>
        </div>

        <p className="login-rodape">© Projectus Concursos</p>
      </section>
    </main>
  );
}
