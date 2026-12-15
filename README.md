# Domiro Next.js

Recriação do site Projectus Concursos, originalmente em PHP, usando Next.js,
TypeScript e App Router. O projeto legado foi mantido na raiz do repositório;
esta aplicação independente está em `domiro-next`.

## Desenvolvimento

```powershell
cd domiro-next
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
