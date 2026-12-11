<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Fábrica 3D — Instruções Permanentes para Agentes de IA

Estas instruções valem para todo o repositório. Leia também, conforme a tarefa:

- `docs/PROJECT.md` — produto, escopo, requisitos e decisões de negócio.
- `docs/ARCHITECTURE.md` — arquitetura, pastas, fluxos e integração com Supabase.
- `docs/DATABASE.md` — entidades, RLS, históricos e migrações.
- `docs/CODING_STANDARDS.md` — padrões de TypeScript, React, serviços e componentes.
- `docs/DEVELOPMENT_WORKFLOW.md` — processo, testes, revisão, Git e commits.

Em caso de conflito: uma instrução explícita do usuário prevalece; depois, este arquivo; depois, os documentos de `docs/`. Nunca invente uma decisão de negócio para resolver um conflito.

## 1. Contexto do projeto

A Fábrica 3D é uma plataforma comercial real de impressão 3D, com e-commerce, orçamentos personalizados, contas de cliente, portfólio e painel administrativo. Não trate o projeto como demonstração descartável.

O repositório ainda está no estado inicial:

- Next.js 16.5.1 com App Router.
- React 19.3.1.
- TypeScript estrito.
- Tailwind CSS 4 via `@tailwindcss/turbopack`.
- ESLint 10 com configuração flat.
- A pasta de rotas atual é `app/` na raiz.
- Supabase, React Hook Form e shadcn/ui **não estão instalados**.
- Zod **não é dependência direta**; existe apenas como dependência transitiva de ferramenta de desenvolvimento.
- Não há framework de testes nem script de typecheck/test.
- O projeto usa `cacheComponents: true` e `partialPrefetching: true`.

A arquitetura-alvo usa `src/`, mas a migração ainda não foi executada. Até que ela seja solicitada:

- Altere `app/` na raiz, não crie `src/app` em paralelo.
- Não mova arquivos de configuração, `public/` ou `.env*`.
- Se a tarefa for explicitamente a migração, siga a seção 14 de `docs/ARCHITECTURE.md` e ajuste o alias `@/*` para `./src/*`.

## 2. Regras obrigatórias do Next.js 16

- Leia a documentação instalada em `node_modules/next/dist/docs/` antes de usar APIs do Next.js.
- Use App Router. Não introduza Pages Router.
- Server Components são o padrão. Use `"use client"` apenas na menor folha que realmente precisa de interação ou API do navegador.
- `cookies()`, `headers()`, `params` e `searchParams` são assíncronos. Use `await`.
- Prefira os helpers gerados `PageProps` e `LayoutProps` para tipar rotas.
- Para sessão/proxy, a convenção do Next.js 16 é `proxy.ts` (ou `src/proxy.ts` após a migração). Não crie `middleware.ts`.
- Com Cache Components habilitado, use `use cache` + `cacheLife` apenas para dados públicos e não personalizados. Nunca cacheie sessão, carrinho autenticado, pedidos, orçamentos ou administração.
- Isole dados dinâmicos em `<Suspense>` e forneça fallback.
- Use `loading.tsx`, `error.tsx`, `global-error.tsx` e `not-found.tsx` quando aplicável.
- Não crie `fetch` interno para consumir a própria aplicação quando uma query de servidor resolve.
- Não altere `next.config.ts`, `tsconfig.json` ou `eslint.config.mjs` sem necessidade direta e justificativa.

## 3. Idiomas e nomenclatura

- Documentação e textos de interface: português do Brasil.
- Código, nomes de funções, variáveis, tipos, tabelas, colunas e commits: inglês.
- Rotas públicas: português, minúsculas e hífen (ex.: `/produtos`, `/orcamento`, `/conta/pedidos`). Rotas técnicas (`/api/...`, `/auth/callback`) seguem a convenção do framework.
- Arquivos de código: `kebab-case`; componentes: `PascalCase`; hooks: `useX`; constantes: `SCREAMING_SNAKE_CASE`.
- Siga a tabela completa em `docs/CODING_STANDARDS.md`.

## 4. TypeScript

- Preserve `strict: true`.
- Não use `any` sem justificativa aprovada. Prefira `unknown` e estreitamento.
- Não use `@ts-ignore`. Se inevitável, use `@ts-expect-error` com explicação.
- Evite assertions `as`; valide com Zod ou guardas de tipo.
- Não use `enum` TypeScript; use uniões literais, `as const` ou tipos gerados do banco.
- Use `type` por padrão; `interface` apenas para contratos extensíveis quando necessário.
- Use `import type` para tipos.
- Tipos gerados do Supabase não são editados manualmente.
- DTOs devem ser mínimos; não envie linhas completas do banco ao cliente.

## 5. Arquitetura e organização

Estrutura-alvo (detalhada em `docs/ARCHITECTURE.md`):

```text
src/app          rotas, layouts, loading/error, route handlers
src/components   UI compartilhada, layout, formulários base, feedback
src/features     módulos de domínio (catalog, cart, checkout, orders, quotes, accounts, portfolio, inventory, admin)
src/hooks        hooks React compartilhados
src/lib          infraestrutura: Supabase, auth, env, erros, logs
src/services     mutações e orquestração de domínio server-only
src/schemas      esquemas Zod compartilhados
src/types        tipos compartilhados e tipos gerados do banco
src/utils        funções puras, sem React/Next/Supabase
src/constants    constantes globais
```

Regras:

- Rota não contém regra de negócio extensa.
- Componente não consulta banco diretamente.
- Leitura fica em `features/<domain>/queries`, server-only, retornando DTO.
- Escrita/transação fica em `src/services`, server-only, sem JSX.
- Server Actions ficam em `features/<domain>/actions` e são finas: validam, autorizam, chamam serviço, invalidam cache e retornam `ActionResult`.
- Feature não importa `app/` nem arquivos internos de outra feature.
- Prefira composição a herança e abstrações pequenas a camadas cerimoniais.
- Antes de criar algo, procure componente, hook, utilidade, schema, query ou serviço existente.

## 6. Regras de servidor e dados

- Valide toda entrada no servidor com Zod: formulários, `params`, `searchParams`, webhooks, variáveis de ambiente e respostas externas críticas.
- Toda Server Action e Route Handler é endpoint público: verifique sessão e autorização.
- Não confie em preço, total, desconto, status, papel ou disponibilidade enviados pelo cliente.
- Valide disponibilidade e preço novamente no checkout.
- Preserve snapshots em pedidos: nomes, SKU, preço unitário, quantidade, totais, endereço e dados do cliente.
- Nunca recalcule pedidos históricos com preços atuais.
- Operações críticas devem ser transacionais e/ou idempotentes.
- Use históricos append-only para mudanças de status.
- Não crie migrações de banco sem autorização explícita e modelo aprovado.
- Não use `select *` em código de aplicação quando apenas alguns campos forem necessários.

## 7. Supabase e segurança

- Use `@supabase/ssr` com clientes separados para browser, servidor e proxy quando a integração for implementada.
- O cliente server-side deve ser criado por requisição.
- A chave `SUPABASE_SERVICE_ROLE_KEY` é secreta e só pode ser usada no servidor, em módulo com `server-only`, após autorização.
- Nunca importe cliente administrativo/`service_role` em Client Components.
- RLS deve ser habilitado em todas as tabelas expostas e testado por perfil.
- O `proxy.ts` faz apenas verificação otimista de sessão; a autorização segura ocorre perto do dado.
- Use `supabase.auth.getUser()` para validar o usuário no servidor. Não confie isoladamente em `getSession()`.
- Layouts não são fronteira de segurança.
- Não exponha mensagens brutas do banco, stack traces ou dados internos.
- Não logue segredos, tokens, cookies, dados pessoais ou conteúdo de arquivos.
- Centralize acesso a `process.env` em `src/lib/env/client.ts` e `src/lib/env/server.ts` quando implementados.
- `.env*` permanece na raiz e nunca deve ser commitado.

## 8. Uploads

- Valide tamanho, extensão, MIME type e finalidade no servidor.
- Nunca aceite caminho de Storage arbitrário do cliente.
- Buckets de catálogo/portfólio podem ser públicos; arquivos de orçamento são privados.
- Gere URLs assinadas temporárias para arquivos privados.
- Para arquivos grandes STL/3MF, avalie URL assinada de upload em vez de enviar pelo corpo de uma Server Action.
- Confirme o objeto no servidor e registre metadados no banco.
- Limites e formatos definitivos estão pendentes (PD-08 / DB-PD-07). Não invente valores.

## 9. Dependências e configuração

- Não instale pacotes sem autorização explícita.
- Nunca instale dependências durante uma tarefa exclusivamente de documentação.
- Use `npm`, pois o projeto tem `package-lock.json`. Não troque o gerenciador de pacotes.
- Não adicione bibliotecas para resolver algo que React, Next.js ou o código existente já resolvem.
- Não crie componentes paralelos ao shadcn/ui.
- Zod, React Hook Form e shadcn/ui só podem ser usados depois de adicionados formalmente ao `package.json`.
- Não altere o lockfile sem uma mudança de dependência intencional.

## 10. Testes e verificação

- Não há framework de testes configurado. Não afirme que testes passaram sem executá-los.
- Quando a infraestrutura existir, siga a matriz de `docs/DEVELOPMENT_WORKFLOW.md`.
- Regras de negócio, autorização, RLS, cálculos e transições de status exigem testes.
- Comandos disponíveis atualmente:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

- Antes de concluir uma alteração de código, execute `npm run lint` e `npm run build`, salvo instrução contrária do usuário.
- Se um comando necessário não existir, não o invente; proponha a criação e peça aprovação.
- Não use dados reais de produção em testes.

## 11. Git e commits

- Não faça commit, push, branch remota ou PR sem solicitação explícita.
- Quando autorizado, use Conventional Commits em **inglês**, com escopo claro.
- Uma mudança lógica por commit; não misture refatoração ampla com feature.
- Nunca commite `.env`, segredos, dumps, arquivos gerados ou dados de clientes.
- Não edite arquivos gerados (`next-env.d.ts`, `.next/`, tipos gerados do Supabase).
- Preserve os blocos gerados pelo `next dev` no topo deste arquivo.
- Antes de commitar, inspecione `git status`, `git diff` e os commits recentes.
- Não faça force push em branch compartilhada.

Exemplos:

```text
feat(catalog): add category filters
fix(quotes): validate uploaded model size
docs(database): document quote status transitions
refactor(orders): extract total calculation
test(auth): cover admin authorization
chore(deps): add approved Supabase packages
```

## 12. Decisões pendentes

Não implemente por suposição as decisões abertas. Consulte as listas em:

- `docs/PROJECT.md` — produto e negócio (PD-01 a PD-14).
- `docs/ARCHITECTURE.md` — arquitetura e infraestrutura.
- `docs/DATABASE.md` — banco, RLS e migrações.

Se a tarefa depender de uma decisão pendente, pare e pergunte. Se a decisão for tomada, atualize o documento correspondente.

## 13. Definição de concluído

Uma entrega está concluída quando:

- Critérios de aceite foram atendidos.
- Regras de negócio estão no servidor e documentadas quando necessário.
- Entrada validada, autorização verificada e RLS considerada.
- Nenhum dado sensível ou segredo foi exposto.
- TypeScript estrito passa, sem `any` não justificado.
- `npm run lint` e `npm run build` passam.
- Testes aplicáveis existem e foram executados.
- Estados de carregamento, vazio, erro e sucesso foram tratados.
- UI responsiva e acessível nas jornadas afetadas.
- Cache invalidado corretamente.
- Documentação e pendências atualizadas.
- Diff pequeno, coeso e sem mudanças não relacionadas.

## 14. Formato de resposta do agente

Ao concluir uma tarefa, informe de forma objetiva:

1. O que foi alterado.
2. Quais verificações foram executadas e o resultado.
3. Quais decisões foram tomadas.
4. Quais pendências ou riscos permanecem.

Não faça resumos longos nem repita o diff. Não comece implementação além do escopo solicitado.
