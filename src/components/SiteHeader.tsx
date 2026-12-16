import Image from "next/image";
import Link from "next/link";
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
      <Link
        className="site-logo"
        href="/"
        aria-label="Project Concursos — página inicial"
      >
        <Image
          src="/images/project-concursos-icone.png"
          alt=""
          width={512}
          height={512}
        />
      </Link>
      <ThemeToggle />
      <h1 className={shineTitle ? "btn-shine" : undefined}>{title}</h1>
      <p>{description}</p>
      {showNavigation && (
        <nav className="acoes navegacao-cabecalho" aria-label="Navegação principal">
          <Link href="/quem-somos">Quem somos?</Link>
          <Link href="/#contato">Entrar em contato</Link>
        </nav>
      )}
    </header>
  );
}
