# Projectus Concursos — Next.js

Recriação do site Projectus Concursos, originalmente em PHP, usando Next.js,
TypeScript e App Router. Esta aplicação é independente e está na raiz deste
repositório.

## Desenvolvimento

```powershell
npm install
npm run dev
```

Abra http://localhost:3000. As páginas de cursos ficam em `/cursos/<slug>`:
`fuzileiro`, `aprendiz-marinheiro`, `epcar`, `essa`, `colegio-naval` e `eear`.

## Verificações

```powershell
npm run lint
npm run build
```

O tema claro/escuro é salvo no navegador e os dados compartilhados dos cursos
ficam em `src/data/courses.ts`.

No Vercel, importe este repositório e use a raiz (`./`) como diretório do
projeto. As configurações padrão do Next.js são suficientes para o deploy.
