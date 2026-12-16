export type Course = {
  slug: string;
  name: string;
  heading: string;
  cardImage: { src: string; width: number; height: number };
  theme: "marinha" | "aeronautica" | "exercito";
  cardDescription: string;
  about: string;
  exam?: {
    title: string;
    paragraphs: string[];
    subjects: { name: string; description: string }[];
    conclusion: string[];
  };
  originalPrice: string;
  launchPrice: string;
};

export const COURSES = [
  {
    slug: "fuzileiro",
    name: "Fuzileiro Naval",
    heading: "Fuzileiro Naval",
    cardImage: {
      src: "/images/courses/fuzileiro-naval.jpg",
      width: 456,
      height: 130,
    },
    theme: "marinha",
    cardDescription:
      "Preparação voltada para quem deseja conquistar uma vaga no curso de Fuzileiro Naval.",
    about:
      "O preparatório foi desenvolvido para candidatos que desejam conquistar uma vaga no curso de Fuzileiro Naval, com conteúdo organizado e orientação focada nas etapas do processo seletivo.",
    exam: {
      title: "Concurso de Fuzileiro Naval – Marinha do Brasil",
      paragraphs: [
        "O concurso de Fuzileiro Naval é destinado a jovens que desejam ingressar na carreira militar da Marinha do Brasil, oferecendo estabilidade profissional após o cumprimento dos requisitos legais, oportunidades de crescimento na carreira, remuneração e benefícios militares.",
        "Para participar, é necessário possuir Ensino Médio completo e ter entre 18 e 21 anos, conforme as exigências do edital.",
        "A prova objetiva é composta por 50 questões de múltipla escolha, distribuídas entre duas disciplinas:",
      ],
      subjects: [
        {
          name: "Língua Portuguesa (25 questões)",
          description:
            "interpretação de textos, ortografia, acentuação, classes gramaticais, concordância, regência, crase e pontuação.",
        },
        {
          name: "Matemática (25 questões)",
          description:
            "operações matemáticas, frações, porcentagem, razão e proporção, regra de três, equações, potenciação, radiciação e geometria.",
        },
      ],
      conclusion: [
        "Além da prova objetiva, o concurso possui etapas de avaliação física, médica e psicológica.",
        "Após a aprovação em todas as etapas e a conclusão do curso de formação, o candidato ingressa na carreira militar como Soldado Fuzileiro Naval da Marinha do Brasil.",
      ],
    },
    originalPrice: "R$ 79,90",
    launchPrice: "R$ 59,90",
  },
  {
    slug: "aprendiz-marinheiro",
    name: "Aprendiz de Marinheiro",
    heading: "Aprendiz de Marinheiro",
    cardImage: {
      src: "/images/courses/aprendiz-de-marinheiro.jpg",
      width: 456,
      height: 130,
    },
    theme: "marinha",
    cardDescription:
      "Conteúdo organizado para estudantes que querem se preparar para o concurso de Aprendiz de Marinheiro.",
    about:
      "O preparatório foi desenvolvido para estudantes que desejam conquistar uma vaga como Aprendiz de Marinheiro, com conteúdo organizado e orientação focada nas etapas do processo seletivo.",
    originalPrice: "R$ 99,90",
    launchPrice: "R$ 79,90",
  },
  {
    slug: "epcar",
    name: "EPCAR",
    heading: "EPCAR",
    cardImage: { src: "/images/courses/epcar.jpg", width: 456, height: 130 },
    theme: "aeronautica",
    cardDescription:
      "Curso preparatório para candidatos à Escola Preparatória de Cadetes do Ar.",
    about:
      "O preparatório foi desenvolvido para candidatos à Escola Preparatória de Cadetes do Ar, com conteúdo organizado e orientação focada nas etapas do processo seletivo.",
    originalPrice: "R$ 119,90",
    launchPrice: "R$ 99,90",
  },
  {
    slug: "essa",
    name: "EsSA",
    heading: "EsSA",
    cardImage: { src: "/images/courses/essa.jpg", width: 456, height: 130 },
    theme: "exercito",
    cardDescription:
      "Preparação focada no concurso da Escola de Sargentos das Armas.",
    about:
      "O preparatório foi desenvolvido para candidatos à Escola de Sargentos das Armas, com conteúdo organizado e orientação focada nas etapas do processo seletivo.",
    originalPrice: "R$ 129,90",
    launchPrice: "R$ 99,90",
  },
  {
    slug: "colegio-naval",
    name: "Colégio Naval",
    heading: "Colégio Naval",
    cardImage: {
      src: "/images/courses/colegio-naval.jpg",
      width: 456,
      height: 130,
    },
    theme: "marinha",
    cardDescription:
      "Conteúdo direcionado aos estudantes que desejam ingressar no Colégio Naval.",
    about:
      "O preparatório foi desenvolvido para estudantes que desejam ingressar no Colégio Naval, com conteúdo organizado e orientação focada nas etapas do processo seletivo.",
    originalPrice: "R$ 149,90",
    launchPrice: "R$ 119,90",
  },
  {
    slug: "eear",
    name: "EEAR",
    heading: "EEAR",
    cardImage: { src: "/images/courses/eear.jpg", width: 456, height: 130 },
    theme: "aeronautica",
    cardDescription:
      "Curso preparatório para candidatos à Escola de Especialistas de Aeronáutica.",
    about:
      "O preparatório foi desenvolvido para candidatos à Escola de Especialistas de Aeronáutica, com conteúdo organizado e orientação focada nas etapas do processo seletivo.",
    originalPrice: "R$ 129,90",
    launchPrice: "R$ 99,90",
  },
] as const satisfies readonly Course[];

export const COURSE_BY_SLUG = Object.fromEntries(
  COURSES.map((course) => [course.slug, course]),
) as Record<string, Course | undefined>;

export const COURSE_FEATURES = [
  "Conteúdo organizado por disciplina",
  "Revisões e resolução de questões",
  "Preparação para provas objetivas",
  "Acompanhamento de desempenho",
  "Orientação sobre o processo seletivo",
];
