import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Projectus Concursos | Cursos Preparatórios Militares",
    template: "%s | Projectus Concursos",
  },
  icons: {
    icon: "/images/project-concursos-icone.png",
  },
  description:
    "Cursos preparatórios para concursos militares: Fuzileiro Naval, Aprendiz de Marinheiro, EPCAR, EsSA, Colégio Naval e EEAR.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){var theme=localStorage.getItem("projectus-tema");document.documentElement.dataset.theme=theme==="escuro"?"dark":"light"})()',
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
