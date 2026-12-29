import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { PageEffects } from "@/components/PageEffects";
import { SiteHeader } from "@/components/SiteHeader";
import {
  COURSE_BY_SLUG,
  COURSE_FEATURES,
  COURSES,
} from "@/data/courses";

type CoursePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSE_BY_SLUG[slug];

  return {
    title: course ? `Preparatório ${course.heading}` : "Curso não encontrado",
    description: course?.cardDescription,
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = COURSE_BY_SLUG[slug];

  if (!course) notFound();

  return (
    <div className="pagina-curso">
      <SiteHeader
        title={`Preparatório para ${course.heading}`}
        description="Conheça como nosso curso pode ajudar na sua preparação."
      />
      <main>
        <section>
          <h2>Sobre o curso</h2>
          <p>{course.about}</p>
        </section>

        {course.exam && (
          <section>
            <h2>{course.exam.title}</h2>
            {course.exam.paragraphs.slice(0, 2).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h3>Matérias cobradas na prova</h3>
            <p>{course.exam.paragraphs[2]}</p>
            <ul>
              {course.exam.subjects.map((subject) => (
                <li key={subject.name}>
                  <strong>{subject.name}:</strong> {subject.description}
                </li>
              ))}
            </ul>
            {course.exam.conclusion.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        )}

        <section>
          <h2>O que você encontrará</h2>
          <ul>
            {COURSE_FEATURES.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <aside className="valores-cursos" aria-labelledby="titulo-valores">
          <h2 id="titulo-valores">Valores do curso</h2>
          <p className="curso-selecionado">{course.name}</p>
          <dl>
            <div>
              <dt>Valor antes do desconto</dt>
              <dd className="valor-anterior">{course.originalPrice}</dd>
            </div>
            <div>
              <dt>Valor com desconto</dt>
              <dd className="valor-com-desconto">{course.launchPrice}</dd>
            </div>
          </dl>
          <AddToCartButton slug={course.slug} courseName={course.name} />
        </aside>

        <section>
          <h2>Quer participar?</h2>
          <p>
            Entre em contato para consultar valores, datas e disponibilidade de
            turmas.
          </p>
          <div className="acoes">
            <Link href="/#contato">Entrar em contato</Link>
            <Link href="/carrinho">Ver carrinho</Link>
            <Link className="voltar" href="/">
              Voltar aos cursos
            </Link>
          </div>
        </section>
      </main>

      <PageEffects key={slug} />
    </div>
  );
}
