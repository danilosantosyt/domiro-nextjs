import Link from "next/link";
import { CartCountLink } from "@/components/CartCountLink";
import { ThemeToggle } from "@/components/ThemeToggle";

type SiteHeaderProps = {
  title: string;
  description: string;
  shineTitle?: boolean;
  showNavigation?: boolean;
};

export function SiteHeader({
  title,
  description,
  shineTitle = false,
  showNavigation = false,
}: SiteHeaderProps) {
  return (
    <header className="container">
      <div className="header-stars--small" aria-hidden="true" />
      <div className="header-stars--medium" aria-hidden="true" />
      <div className="header-stars--large" aria-hidden="true" />
      <div className="acoes-cabecalho">
        <Link className="botao-login-cabecalho" href="/login">
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
          <span>Login</span>
        </Link>
        <ThemeToggle />
      </div>
      <h1 className={shineTitle ? "btn-shine" : undefined}>{title}</h1>
      <p>{description}</p>
      {showNavigation && (
        <nav className="acoes navegacao-cabecalho" aria-label="Navegação principal">
          <Link href="/quem-somos">Quem somos?</Link>
          <Link href="/#contato">Entrar em contato</Link>
          <CartCountLink />
        </nav>
      )}
    </header>
  );
}
