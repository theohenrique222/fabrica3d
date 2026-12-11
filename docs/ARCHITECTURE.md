# Fábrica 3D — Arquitetura Técnica

> Este documento descreve a arquitetura-alvo da plataforma e o estado atual verificado do repositório. Ele não implementa funcionalidades nem altera configurações. Decisões ainda abertas estão explícitas.

## 1. Resumo executivo

A Fábrica 3D será uma aplicação **Next.js com App Router**, usando **React Server Components por padrão**, **TypeScript estrito**, **Tailwind CSS**, **Supabase** (PostgreSQL, Auth e Storage), **Zod** para validação e **shadcn/ui** para a base de componentes.

A arquitetura adota módulos por domínio de negócio (`src/features`), separação entre leitura e escrita, validação e autorização no servidor, RLS como última linha de defesa e componentes de interface reutilizáveis.

O repositório atual ainda está no estado inicial gerado pelo `create-next-app`. A estrutura-alvo com `src/` e as dependências de negócio serão introduzidas em etapas posteriores, de forma incremental e revisada.

## 2. Estado atual verificado

| Item | Estado atual |
| --- | --- |
| Next.js | `16.5.1`, App Router |
| React | `19.3.1` |
| TypeScript | `5.9.3`, `strict: true` |
| Estrutura de rotas | `app/` na raiz do projeto (ainda não há `src/`) |
| Alias de importação | `@/*` aponta para `./*` |
| Tailwind CSS | `4.3.3`, integrado via `@tailwindcss/turbopack` no `next.config.ts` |
| Cache | `cacheComponents: true` e `partialPrefetching: true` habilitados |
| ESLint | `eslint` 10 com configuração flat e `eslint-config-next` |
| Testes | Nenhum framework de testes instalado |
| Supabase | Não instalado e não configurado |
| Zod | Não é dependência direta; existe apenas como dependência transitiva de ferramenta de desenvolvimento |
| React Hook Form | Não instalado |
| shadcn/ui | Não instalado; nenhum primitivo Radix ou utilitário associado está presente |
| Proxy/middleware | Ainda não existe. No Next.js 16, a convenção é `proxy.ts`, não `middleware.ts` |

> **Importante:** não trate Zod, Supabase, React Hook Form ou shadcn/ui como disponíveis até que sejam adicionados formalmente ao `package.json`. A instalação de dependências não faz parte desta tarefa.

## 3. Stack-alvo

| Camada | Tecnologia | Observação |
| --- | --- | --- |
| Framework | Next.js 16 App Router | Server Components e Server Actions; `proxy.ts` para sessão. |
| UI | React 19 | Componentes de servidor por padrão; cliente apenas quando necessário. |
| Linguagem | TypeScript estrito | Sem `any` não justificado; tipos gerados para o banco. |
| Estilo | Tailwind CSS 4 | CSS-first; tokens e componentes reutilizáveis. |
| Componentes | shadcn/ui | Instalado sob demanda em `src/components/ui`, sem criar uma biblioteca paralela. |
| Banco | Supabase PostgreSQL | Fonte de verdade transacional. |
| Autenticação | Supabase Auth | Sessão em cookies com `@supabase/ssr`. |
| Arquivos | Supabase Storage | Buckets públicos para catálogo/portfólio e privados para orçamentos. |
| Validação | Zod | Esquemas compartilhados e validação de fronteira. |
| Formulários | React Hook Form | Apenas em formulários complexos; integração com Zod. |
| Datas e dinheiro | Utilitários internos | Datas em UTC; dinheiro em centavos inteiros. |

### 3.1 Dependências planejadas, ainda não instaladas

Quando a implementação for autorizada, a expectativa é adicionar:

- `@supabase/supabase-js` e `@supabase/ssr`.
- `zod` como dependência direta.
- `react-hook-form` e `@hookform/resolvers` apenas se os formulários justificarem.
- Dependências geradas pelo shadcn/ui para os componentes efetivamente usados (por exemplo, Radix UI, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`).

Cada adição deve ser justificada, revisada e registrada. Não instalar pacotes durante tarefas de documentação.

## 4. Princípios arquiteturais

1. **Servidor por padrão:** páginas, layouts e acesso a dados são Server Components. `"use client"` é aplicado apenas em folhas interativas.
2. **Fronteiras explícitas:** toda Server Action e Route Handler é tratada como endpoint público e valida autenticação, autorização e entrada.
3. **Separação de responsabilidades:** rota não contém regra de negócio; componente não consulta banco; serviço não renderiza interface.
4. **Dados mínimos:** consultas retornam DTOs com apenas os campos necessários; segredos e dados sensíveis nunca atravessam a fronteira para o cliente.
5. **Validação centralizada:** um mesmo esquema Zod protege cliente e servidor, com o servidor como autoridade final.
6. **RLS como defesa adicional:** a autorização de aplicação não substitui RLS, e RLS não substitui a autorização de servidor.
7. **Reutilização sem abstração prematura:** componentes, hooks e utilitários são extraídos quando há repetição real ou contrato claro.
8. **Configuração preservada:** alterações em `next.config.ts`, `tsconfig.json` e ESLint exigem justificativa e revisão específicas.

## 5. Estrutura de pastas-alvo

A estrutura abaixo assume a migração do `app/` da raiz para `src/app/`. Essa migração ainda não foi executada. Ver a seção 14.

```text
fabrica3d/
├── AGENTS.md
├── README.md
├── docs/
│   ├── PROJECT.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── CODING_STANDARDS.md
│   └── DEVELOPMENT_WORKFLOW.md
├── public/
│   ├── images/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── (storefront)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── produtos/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── loading.tsx
│   │   │   │   ├── error.tsx
│   │   │   │   └── [slug]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── loading.tsx
│   │   │   ├── categorias/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx
│   │   │   ├── carrinho/
│   │   │   │   └── page.tsx
│   │   │   ├── checkout/
│   │   │   │   ├── page.tsx
│   │   │   │   └── sucesso/
│   │   │   │       └── page.tsx
│   │   │   ├── orcamento/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [protocolo]/
│   │   │   │       └── page.tsx
│   │   │   ├── portfolio/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx
│   │   │   ├── sobre/
│   │   │   │   └── page.tsx
│   │   │   └── contato/
│   │   │       └── page.tsx
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   ├── entrar/
│   │   │   │   └── page.tsx
│   │   │   ├── cadastro/
│   │   │   │   └── page.tsx
│   │   │   └── recuperar-senha/
│   │   │       └── page.tsx
│   │   ├── (customer)/
│   │   │   ├── layout.tsx
│   │   │   └── conta/
│   │   │       ├── page.tsx
│   │   │       ├── pedidos/
│   │   │       │   ├── page.tsx
│   │   │       │   └── [id]/
│   │   │       │       └── page.tsx
│   │   │       └── orcamentos/
│   │   │           ├── page.tsx
│   │   │           └── [id]/
│   │   │               └── page.tsx
│   │   ├── (admin)/
│   │   │   ├── layout.tsx
│   │   │   └── admin/
│   │   │       ├── page.tsx
│   │   │       ├── produtos/
│   │   │       │   ├── page.tsx
│   │   │       │   ├── novo/
│   │   │       │   │   └── page.tsx
│   │   │       │   └── [id]/
│   │   │       │       └── page.tsx
│   │   │       ├── categorias/
│   │   │       ├── pedidos/
│   │   │       ├── orcamentos/
│   │   │       ├── clientes/
│   │   │       ├── estoque/
│   │   │       └── portfolio/
│   │   ├── auth/
│   │   │   └── callback/
│   │   │       └── route.ts
│   │   ├── api/
│   │   │   └── webhooks/
│   │   │       └── [provider]/
│   │   │           └── route.ts
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── error.tsx
│   │   ├── global-error.tsx
│   │   └── not-found.tsx
│   ├── proxy.ts
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── forms/
│   │   ├── feedback/
│   │   └── seo/
│   ├── features/
│   │   ├── catalog/
│   │   │   ├── components/
│   │   │   ├── queries/
│   │   │   ├── schemas/
│   │   │   ├── types/
│   │   │   └── utils/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── orders/
│   │   ├── quotes/
│   │   ├── accounts/
│   │   ├── portfolio/
│   │   ├── inventory/
│   │   └── admin/
│   ├── hooks/
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── server.ts
│   │   │   ├── proxy.ts
│   │   │   └── admin.ts
│   │   ├── auth/
│   │   │   ├── require-admin.ts
│   │   │   └── require-customer.ts
│   │   ├── env/
│   │   │   ├── client.ts
│   │   │   └── server.ts
│   │   ├── errors.ts
│   │   ├── logger.ts
│   │   ├── rate-limit.ts
│   │   └── utils.ts
│   ├── services/
│   │   ├── orders/
│   │   ├── quotes/
│   │   ├── inventory/
│   │   ├── payments/
│   │   ├── storage/
│   │   └── notifications/
│   ├── schemas/
│   ├── types/
│   │   └── database.ts
│   ├── utils/
│   └── constants/
├── next.config.ts
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── .env.example
```

### 5.1 Responsabilidade de cada diretório

| Diretório | Responsabilidade | Não deve conter |
| --- | --- | --- |
| `src/app` | Rotas, layouts, `loading`, `error`, `not-found`, Route Handlers e composição de páginas. | Regras de negócio extensas, consultas diretas ao Supabase, componentes gigantes. |
| `src/components` | Componentes compartilhados e independentes de domínio: UI, layout, formulários base e feedback. | Regras de catálogo, pedidos ou orçamentos. |
| `src/components/ui` | Primitivos do shadcn/ui e variações visuais genéricas. | Lógica de negócio ou acesso a dados. |
| `src/features` | Módulos por domínio, com componentes, ações, consultas, esquemas, tipos e utilitários específicos. | Importar `src/app` ou outra feature por caminhos internos. |
| `src/hooks` | Hooks React reutilizáveis entre features ou componentes. | Regras de servidor, acesso direto ao banco, hooks usados em um único lugar sem motivo. |
| `src/lib` | Infraestrutura e integrações: Supabase, autenticação, ambiente, erros, logs e utilitários de infraestrutura. | Regras de negócio de catálogo/pedidos. |
| `src/services` | Operações de aplicação e domínio: mutações, orquestração entre entidades e integrações externas. | JSX, componentes de interface, parsing de formulário. |
| `src/schemas` | Esquemas Zod compartilhados entre features, ações, serviços e formulários. | Esquemas usados por um único domínio, que devem ficar na feature. |
| `src/types` | Tipos compartilhados e tipos gerados do banco. | Tipos locais de um único componente. |
| `src/utils` | Funções puras, sem React, Next.js ou Supabase. | Efeitos colaterais, chamadas de rede, acesso a `process.env`. |
| `src/constants` | Constantes globais e enums de domínio compartilhados. | Dados sensíveis ou configuração de ambiente. |
| `docs` | Documentação de produto, arquitetura, banco e processos. | Código de aplicação. |

### 5.2 Organização interna de uma feature

Cada feature deve ter apenas as pastas necessárias. Não criar todas as subpastas por padrão.

```text
src/features/quotes/
├── components/        # UI específica de orçamentos
├── actions/           # Server Actions de orçamento
├── queries/           # Leitura server-only e DTOs
├── schemas/           # Zod específico de orçamento
├── types/             # Tipos específicos de orçamento
└── utils/             # Funções puras específicas de orçamento
```

Regras:

- `components` pode importar `queries`, `types`, `schemas` e `utils` da própria feature.
- `actions` valida entrada, verifica sessão/permissão, chama `src/services` quando houver regra de negócio e invalida caches.
- `queries` roda somente no servidor e retorna DTOs seguros.
- Se a feature tiver uma API pública para outras features, expor por um `index.ts` mínimo. Não criar barrels globais que gerem ciclos.
- Uma feature não deve importar arquivos internos de outra feature. Compartilhe o necessário em `components`, `schemas`, `types`, `utils` ou `services`.

## 6. Direção de dependências

```text
src/app
  ├──> src/features
  │      ├──> src/services
  │      │      └──> src/lib
  │      ├──> src/components
  │      ├──> src/schemas
  │      ├──> src/types
  │      └──> src/utils
  ├──> src/components
  └──> src/lib (auth, env, infraestrutura)

src/services ──> src/lib, src/types, src/schemas
src/lib ───────> src/types, src/utils, src/constants
src/utils ─────> sem dependência de React, Next.js ou Supabase
```

Regras de dependência:

- `src/app` pode importar features, componentes e infraestrutura.
- Features não importam `src/app`.
- Serviços não importam componentes de UI.
- Utilitários puros não importam React, Next.js ou Supabase.
- Infraestrutura não importa regras de negócio de features.
- Evitar dependências circulares entre features. Quando duas features compartilham uma regra, extraia para `src/services` ou para um módulo compartilhado.

## 7. Fluxos de dados

### 7.1 Leitura pública (catálogo, produto, portfólio)

```text
Página (Server Component)
  -> feature/queries
    -> cliente Supabase server-side
      -> consulta com RLS
        -> DTO seguro
          -> UI (Server Component)
```

- Páginas públicas não importam o cliente browser do Supabase.
- Consultas retornam apenas campos necessários.
- Dados públicos e não personalizados podem usar `use cache` e `cacheLife`.
- Dados que dependem de sessão, cookies, `searchParams` ou administração não devem ser cacheados compartilhadamente.
- Toda entrada dinâmica (`params`, `searchParams`, cookies) deve ser tratada com o modelo assíncrono do Next.js 16 e envolta em `<Suspense>` quando bloquear a renderização.

### 7.2 Escrita (carrinho, pedido, orçamento, produto)

```text
Formulário/Cliente
  -> Server Action (features/*/actions)
    -> Zod safeParse
    -> verificação de sessão e autorização
    -> serviço de domínio (src/services)
      -> cliente Supabase correto
        -> transação/operação
        -> histórico/auditoria
    -> revalidatePath/revalidateTag
    -> ActionResult tipado
      -> UI com useActionState / React Hook Form
```

- Server Actions são endpoints públicos: nunca confiar no fato de o botão estar visível.
- O cliente pode fazer validação imediata, mas o servidor é a autoridade.
- Preços, totais, descontos, disponibilidade e permissões são calculados ou verificados no servidor.
- Operações com risco de duplicidade usam chave de idempotência e restrições únicas no banco.

### 7.3 Upload de imagens e arquivos 3D

Recomendação técnica, sujeita à definição de limites:

```text
Cliente solicita upload
  -> Server Action/autorização
    -> valida tipo declarado, tamanho e finalidade
    -> gera URL assinada restrita ao bucket/caminho do usuário ou da solicitação
  -> Cliente envia o arquivo diretamente ao Supabase Storage
  -> Server Action confirma o objeto, valida metadados e grava o registro no banco
```

- Arquivos grandes (STL/3MF) não devem transitar pelo corpo de uma Server Action sem avaliar o limite de body do servidor.
- Imagens pequenas podem usar Server Actions se o limite for adequado.
- Buckets de orçamento são privados.
- O caminho do objeto não pode ser arbitrário; deve incluir identificador seguro, nunca dados sensíveis.
- A autorização para gerar URL assinada é obrigatória.
- O tipo MIME e a extensão devem ser validados; a validação de conteúdo deve ser definida conforme o formato.
- Limites exatos, formatos aceitos e retenção estão pendentes (PD-08).

### 7.4 Webhooks de pagamento

```text
Provedor de pagamento
  -> Route Handler (src/app/api/webhooks/[provider]/route.ts)
    -> verificação de assinatura
    -> idempotência
    -> serviço de pagamento/pedido
    -> atualização de status + histórico
```

- Webhooks não usam sessão de usuário.
- A assinatura do provedor deve ser validada.
- O processamento deve ser idempotente e tolerar reenvios.
- Provedor, eventos e formato ainda estão pendentes (PD-01).

## 8. Fronteiras servidor/cliente

### 8.1 Server Components

Usar por padrão para:

- Páginas, layouts e a maior parte da árvore.
- Leitura de dados e composição de conteúdo.
- Acesso a segredos, banco e serviços internos.
- Metadados, SEO e parâmetros de rota.

### 8.2 Client Components

Usar somente quando necessário para:

- Estado local e eventos (`onClick`, `onChange`).
- `useEffect`, APIs do navegador, `localStorage`.
- Hooks customizados.
- Formulários com interação rica.
- Componentes de terceiros que exigem cliente.

Boas práticas:

- Colocar `"use client"` na folha interativa, não no layout inteiro.
- Passar para o cliente apenas dados serializáveis e mínimos.
- Não importar `src/lib/supabase/server.ts`, `src/lib/env/server.ts` ou qualquer módulo `server-only` em Client Components.
- Preferir composição: um wrapper cliente recebe Server Components via `children`.
- Não buscar dados em `useEffect` quando a informação puder ser lida no servidor.
- Busca em cliente só é aceitável com justificativa (interação, atualização em tempo real, paginação incremental). Bibliotecas de data fetching no cliente não estão instaladas e não devem ser adicionadas sem necessidade.

### 8.3 Formulários

- Formulários simples: `action` com Server Action e `useActionState`.
- Formulários complexos: React Hook Form com `zodResolver`, mantendo a mesma validação no servidor.
- Mensagens de erro em português, associadas ao campo quando possível.
- Nunca enviar preço, papel, status ou total como fonte de verdade do cliente.
- Após sucesso, invalidar cache e redirecionar ou retornar resultado tipado.

## 9. Integração com Supabase

### 9.1 Clientes previstos

| Arquivo | Uso | Ambiente |
| --- | --- | --- |
| `src/lib/supabase/client.ts` | Cliente browser para Auth/Storage e operações permitidas por RLS. | Cliente |
| `src/lib/supabase/server.ts` | Cliente por requisição com cookies, para Server Components, Server Actions e Route Handlers. | Servidor |
| `src/lib/supabase/proxy.ts` | Atualização/renovação de sessão no `proxy.ts`. | Servidor/proxy |
| `src/lib/supabase/admin.ts` | Cliente com `service_role` para operações privilegiadas após autorização. | Servidor, uso restrito |

Regras:

- Usar `@supabase/ssr` para integração de cookies; não montar autenticação manualmente.
- O cliente server-side deve ser criado por requisição, não como singleton global.
- O cliente browser pode ser singleton.
- `src/lib/supabase/admin.ts` deve importar `server-only` e nunca ser importado por código cliente.
- O cliente administrativo ignora RLS; usá-lo apenas quando a operação exigir privilégio e depois de verificar sessão/permissão.
- Preferir o cliente do usuário e RLS para operações normais. Não usar `service_role` como atalho.

### 9.2 Variáveis de ambiente

Nomes propostos, sujeitos à configuração real do projeto Supabase:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

- Apenas variáveis `NEXT_PUBLIC_*` chegam ao navegador.
- `SUPABASE_SERVICE_ROLE_KEY` é secreta e só pode ser lida no servidor.
- `.env*` permanece na raiz, inclusive com `src/`, conforme o Next.js.
- Criar `.env.example` sem valores reais.
- Validar as variáveis na inicialização com Zod em `src/lib/env/client.ts` e `src/lib/env/server.ts`.
- Não usar `process.env` espalhado pelo código; centralizar o acesso.
- Se o projeto Supabase usar as novas chaves publishable/secret, manter o mesmo princípio de separação e atualizar a nomenclatura de forma centralizada.

### 9.3 Tipos do banco

- Gerar tipos a partir do Supabase CLI para `src/types/database.ts`.
- O arquivo gerado não deve ser editado manualmente.
- Tipos de domínio e DTOs podem derivar dos tipos gerados, sem expor a estrutura bruta na UI.
- Regenerar os tipos após cada migração aprovada.

## 10. Autenticação e autorização

### 10.1 Autenticação

- Supabase Auth com e-mail/senha, confirmação de e-mail e recuperação de senha.
- Sessão persistida em cookies HttpOnly gerenciados por `@supabase/ssr`.
- `src/proxy.ts` renova a sessão e executa apenas verificações otimistas, sem consultas pesadas ao banco.
- Em verificações seguras no servidor, usar `supabase.auth.getUser()` para validar o usuário. Não confiar isoladamente em `getSession()`.
- Logout encerra a sessão e limpa cookies.
- Callback de autenticação em `src/app/auth/callback/route.ts`.

### 10.2 Autorização

- O papel do usuário fica no banco (por exemplo, `profiles.role` ou estrutura equivalente aprovada).
- Toda leitura sensível e toda mutação verificam o papel no servidor.
- O `proxy.ts` pode redirecionar usuários não autenticados, mas não é a única barreira.
- Layouts não são fronteira de segurança. Cada página, Server Action, query e Route Handler deve verificar o acesso perto do dado.
- RLS é habilitado em todas as tabelas expostas.
- Funções auxiliares de RLS, como `is_admin()`, devem ser `security definer` com `search_path` fixo e sem recursão.
- A promoção de papel não pode ser feita pelo próprio cliente; deve ocorrer por operação administrativa auditada.
- O cliente administrativo (`service_role`) só é usado após autorização explícita no servidor.

### 10.3 Proteção do painel

- Rotas em `(admin)` exigem sessão válida e papel administrativo.
- A verificação ocorre no layout para UX e novamente em cada página/ação/consulta.
- Ações administrativas registram quem executou e quando, quando a operação for sensível.
- Não retornar dados de outros clientes em listagens ou detalhes administrativos sem necessidade operacional.

## 11. Renderização, cache e revalidação

O projeto já está com **Cache Components** e **Partial Prefetching** habilitados. A arquitetura deve respeitar esse modelo:

- Usar `use cache` em funções/componentes públicos que podem ser cacheados.
- Combinar com `cacheLife` para definir a duração.
- Usar tags de cache por domínio (`products`, `product:<slug>`, `portfolio`) e invalidar com `revalidateTag` após mutações.
- Não usar cache compartilhado para dados personalizados, sessão, carrinho autenticado, pedidos, orçamentos ou administração.
- Dados dinâmicos não cacheados devem ser isolados em `<Suspense>` com fallback adequado.
- Não criar cache manual em memória global; o ambiente serverless não garante estado compartilhado.
- Revalidar caminhos específicos após mutações administrativas.
- Metadados devem ser gerados no servidor e refletir o conteúdo público.

## 12. Segurança

Além de autenticação, autorização e RLS:

- Validar toda entrada com Zod, incluindo `params`, `searchParams`, `FormData`, JSON e webhooks.
- Sanitizar textos exibidos e evitar HTML não confiável.
- Não expor mensagens internas de banco ou stack traces ao usuário.
- Aplicar limite de tamanho e quantidade em uploads.
- Restringir buckets e caminhos de Storage; usar URLs assinadas de curta duração para conteúdo privado.
- Usar HTTPS e cookies `Secure`, `HttpOnly` e `SameSite` adequados.
- Adotar rate limiting em login, cadastro, contato, orçamento, upload e webhooks. A solução ainda não foi escolhida.
- Configurar cabeçalhos de segurança (CSP, HSTS, etc.) após definir as origens necessárias. Nada foi alterado nesta tarefa.
- Não logar dados pessoais, tokens, arquivos ou payloads sensíveis.
- Nunca commitar `.env`, chaves, dumps ou arquivos de clientes.
- Revisar dependências e evitar pacotes não mantidos.
- Operações críticas devem ser idempotentes e auditáveis.

## 13. Erros, observabilidade e operação

- Erros esperados de negócio são retornados como resultado tipado, não como exceção genérica.
- Erros inesperados são registrados no servidor e convertidos em mensagem segura para o usuário.
- `error.tsx` e `global-error.tsx` tratam falhas de renderização; `not-found.tsx` trata recursos ausentes.
- Ações devem retornar um contrato consistente, por exemplo `ActionResult<T>` com sucesso, mensagem e erros de campo.
- Logs devem incluir contexto suficiente para diagnóstico sem vazar segredos.
- Um identificador de correlação pode ser adicionado quando houver observabilidade definida.
- Ferramenta de monitoramento, alertas, backup e restauração ainda precisam ser escolhidas e documentadas.

## 14. Migração do estado atual para a arquitetura-alvo

A migração é uma etapa de implementação futura, não executada nesta documentação.

1. Mover `app/` para `src/app/`, incluindo `layout.tsx`, `page.tsx`, `globals.css` e `favicon.ico`.
2. Manter `public/`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `package.json` e `.env*` na raiz.
3. Atualizar `tsconfig.json` para `"@/*": ["./src/*"]`.
4. Criar `src/proxy.ts` quando a autenticação for implementada.
5. Verificar a detecção de conteúdo do Tailwind CSS 4 com `src/`; se necessário, ajustar fontes no CSS, sem reintroduzir configuração legada desnecessária.
6. Adicionar dependências de negócio somente após aprovação, com lockfile atualizado.
7. Configurar Supabase, variáveis de ambiente e tipos gerados.
8. Executar `npm run lint` e `npm run build` após a migração.
9. Não criar migrações de banco enquanto o modelo não for aprovado.

> **Atenção:** enquanto houver `app/` na raiz, o Next.js ignora `src/app`. A migração deve ser feita de uma vez, com a árvore de rotas movida e o alias atualizado, para evitar duas fontes de verdade.

## 15. Decisões arquiteturais

| ID | Decisão | Status | Consequência |
| --- | --- | --- | --- |
| AD-01 | Next.js App Router com Server Components por padrão. | Aceita | Menos JavaScript no cliente e acesso seguro a dados no servidor. |
| AD-02 | Adotar `src/` como pasta de aplicação. | Alvo aprovado nesta documentação | Requer migração futura do `app/` e ajuste do alias. |
| AD-03 | Supabase como banco, Auth e Storage. | Alvo | Dependências e configuração ainda não existem. |
| AD-04 | Sessão baseada em cookies com `@supabase/ssr`. | Planejada | Exige `proxy.ts` e clientes server/browser bem separados. |
| AD-05 | Papel em tabela de perfil + RLS + autorização de servidor. | Planejada | Evita confiar apenas em claims ou UI. |
| AD-06 | Dinheiro em centavos inteiros e moeda BRL no MVP. | Aceita | Evita erros de ponto flutuante; conversão apenas na apresentação. |
| AD-07 | Módulos por domínio em `src/features`. | Aceita | Reduz acoplamento e facilita evolução. |
| AD-08 | Zod em todas as fronteiras. | Aceita | Requer dependência direta futura. |
| AD-09 | Cache Components e tags por domínio. | Aceita (configuração existente) | Dados pessoais e administrativos ficam fora do cache compartilhado. |
| AD-10 | Uploads grandes via URL assinada. | Recomendada, sujeita a limites | Evita body limit de Server Actions; exige confirmação server-side. |
| AD-11 | Checkout para visitante ou apenas autenticado. | Pendente | Afeta carrinho, autenticação e criação de pedido. |
| AD-12 | Provedor de pagamento e meios aceitos. | Pendente | Afeta checkout, webhooks e status. |
| AD-13 | Notificações por e-mail/WhatsApp. | Pendente | Afeta serviços, templates e operação. |
| AD-14 | Papéis internos adicionais. | Pendente | Afeta RLS, permissões e painel. |

## 16. Decisões técnicas pendentes

Além das decisões de produto listadas em `docs/PROJECT.md`:

- Estratégia de persistência do carrinho anônimo e autenticado.
- Formato e limite de arquivos STL/3MF; validação de conteúdo e antivírus.
- Provedor de e-mail transacional e/ou integração com WhatsApp.
- Ferramenta de rate limiting compatível com o ambiente de deploy.
- Solução de observabilidade, logs e alertas.
- Estratégia de deploy, domínio, ambientes e segredos.
- Política de backup e restauração do Supabase.
- Definição de cache e invalidação para catálogo e portfólio.
- Estratégia de busca (PostgreSQL full-text, `pg_trgm` ou serviço externo).
- Estratégia de numeração de pedidos e protocolos de orçamento.
- Necessidade de fila/processamento assíncrono para e-mails, imagens e webhooks.
- Estratégia de testes e ferramentas a instalar.
