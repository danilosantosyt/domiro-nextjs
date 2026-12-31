import Link from "next/link";
import Image from "next/image";
import { PageEffects } from "@/components/PageEffects";
import { SiteHeader } from "@/components/SiteHeader";
import { COURSES } from "@/data/courses";

export default function Home() {
  return (
    <div className="pagina-inicial">
      <SiteHeader
        title="ProjectusConcursos"
        description="Escolha o curso desejado e saiba mais sobre a preparação."
        shineTitle
        showNavigation
      />

      <main>
        <section className="mensagem-motivacional" aria-labelledby="titulo-motivacao">
          <span>Prepare-se para conquistar seu futuro</span>
          <h2 id="titulo-motivacao">Cada conquista começa com uma decisão</h2>
          <p>
            Não espere o momento perfeito. Comece hoje, mantenha o foco e
            transforme seu objetivo em realidade com uma preparação dedicada.
          </p>
        </section>

        <section className="cursos" aria-label="Cursos disponíveis">
          {COURSES.map((course) => (
            <article
              className={`curso tema-${course.theme}`}
              key={course.slug}
            >
              <div className="curso-imagem">
                <Image
                  src={course.cardImage.src}
                  alt=""
                  width={course.cardImage.width}
                  height={course.cardImage.height}
                  unoptimized
                />
              </div>
              <div className="curso-conteudo">
                <h2>{course.name}</h2>
                <p>{course.cardDescription}</p>
                <Link href={`/cursos/${course.slug}`}>Quero saber mais</Link>
              </div>
            </article>
          ))}
        </section>

        <section className="concursos-prefeitura" aria-labelledby="titulo-prefeitura">
          <h2 id="titulo-prefeitura">Concursos de Prefeitura</h2>
          <div className="prefeitura-card">
            <span className="status-em-breve">Em breve</span>
            <h3>Concursos para a Prefeitura de São João de Meriti e PRF</h3>
            <p>
              Em breve, mais informações sobre a preparação para esses concursos.
            </p>
          </div>
        </section>

        <section id="contato" aria-labelledby="titulo-contato">
          <h2 id="titulo-contato">Quer saber mais?</h2>
          <p>
            Entre em contato para conhecer valores, datas e conteúdos de cada
            curso.
          </p>
          <a
            className="botao-whatsapp"
            href="https://wa.me/5521981493620?text=Ol%C3%A1%2C%20vim%20pelo%20site%20ProjectusConcursos%20e%20gostaria%20de%20adquirir%20um%20produto"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/images/whatsapp.png"
              alt=""
              width={512}
              height={512}
            />
            WhatsApp
          </a>
        </section>
      </main>
      <PageEffects />
    </div>
  );
}
