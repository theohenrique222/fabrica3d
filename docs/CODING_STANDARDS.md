# Fábrica 3D — Padrões de Código

> Documentação em português; identificadores de código, nomes de arquivos de código e APIs internas em inglês. Textos de interface para o usuário final em português do Brasil.

## 1. Princípios gerais

- Priorizar clareza sobre esperteza.
- Escrever código simples, tipado e testável.
- Aplicar DRY apenas quando a duplicação for real e estável.
- Evitar abstrações prematuras e camadas sem responsabilidade clara.
- Manter funções e componentes pequenos, com uma responsabilidade principal.
- Separar regra de negócio de interface, infraestrutura e roteamento.
- Explicitar decisões e efeitos colaterais.
- Não adicionar dependências sem justificativa, revisão e aprovação.
- Não deixar código morto, comentado ou `TODO` sem contexto e responsável.

## 2. TypeScript

### 2.1 Regras obrigatórias

- `strict: true` já está habilitado e deve permanecer.
- Proibido `any` sem justificativa técnica aprovada. Preferir `unknown` e estreitar com validação.
- Não usar `@ts-ignore`; se inevitável, usar `@ts-expect-error` com explicação e prazo de remoção.
- Evitar asserções `as` para “resolver” tipos. Usar Zod, guardas de tipo ou tipos derivados.
- Usar `import type` para importações somente de tipo.
- Não usar `enum` TypeScript. Preferir uniões literais, objetos `as const` ou tipos gerados do banco.
- Preferir `type` para uniões, interseções, mapped types e aliases. Usar `interface` apenas para contratos públicos extensíveis ou declaration merging, quando realmente necessário.
- Tipar retornos de funções exportadas de serviços, ações e utilitários quando o tipo não for óbvio.
- Usar `satisfies` para validar configurações sem perder a inferência.
- Não usar non-null assertion (`!`) sem invariante comprovada; prefira checagem explícita.
- Evitar `object` genérico; tipar a estrutura esperada.
- Tratar `undefined` e `null` explicitamente.
- Não exportar tipos de banco brutos para componentes cliente; usar DTOs.

### 2.2 Tipos derivados e contratos

- Tipos de entrada de formulário e serviço derivam do esquema Zod com `z.infer`.
- Tipos de resposta usam nomes claros: `ProductDTO`, `OrderSummaryDTO`, `QuoteDetailsDTO`.
- Resultados de ações usam um contrato discriminado:

```ts
type ActionResult<T> =
  | { success: true; data: T }
  | {
      success: false;
      message: string;
      code?: string;
      fieldErrors?: Record<string, string[]>;
    };
```

- Tipos gerados do Supabase ficam em `src/types/database.ts` e não são editados manualmente.
- Tipos locais de uma feature ficam em `src/features/<feature>/types`; tipos compartilhados em `src/types`.

## 3. Convenções de nomenclatura

| Elemento | Convenção | Exemplo |
| --- | --- | --- |
| Arquivos e pastas | `kebab-case` | `product-card.tsx`, `create-order.ts` |
| Arquivos de rota | Convenção do Next.js | `page.tsx`, `layout.tsx`, `route.ts` |
| Componentes | `PascalCase` | `ProductCard`, `QuoteStatusBadge` |
| Hooks | `use` + `PascalCase` | `useProductFilters`, `useMediaQuery` |
| Funções | `camelCase`, verbo | `getProductBySlug`, `createOrder` |
| Booleanos | `is`, `has`, `can`, `should` | `isPublished`, `hasStock`, `canApprove` |
| Constantes | `SCREAMING_SNAKE_CASE` | `MAX_UPLOAD_SIZE_BYTES` |
| Tipos e interfaces | `PascalCase` | `Product`, `OrderItemDTO` |
| Props | Sufixo `Props` | `ProductCardProps` |
| Entrada de schema | Sufixo `Input` | `ProductInput` |
| DTOs | Sufixo `DTO` | `OrderSummaryDTO` |
| Server Actions | Verbo + entidade | `createOrder`, `approveQuote` |
| Queries | `get`/`list` + entidade | `getQuoteByProtocol`, `listActiveProducts` |
| Serviços | Verbo de negócio | `convertQuoteToOrder` |
| Esquemas Zod | `camelCase` + `Schema` | `productSchema`, `checkoutSchema` |
| Tabelas/colunas SQL | `snake_case` | `order_items`, `unit_price_cents` |
| Rotas públicas | Português, minúsculas, hífen | `/produtos`, `/orcamento`, `/conta/pedidos` |
| Rotas técnicas | Convenção do framework | `/api/webhooks/[provider]`, `/auth/callback` |

Regras adicionais:

- Não usar abreviações obscuras (`usr`, `prd`, `qtd`). Exceções consagradas: `id`, `url`, `sku`, `dto`, `db`.
- Evitar nomes genéricos como `data`, `item`, `info`, `handle`, `manager` sem contexto.
- Funções devem dizer o que fazem. `handleClick` é aceitável em um handler local; `processData` não é.
- Nomes de status e labels devem ser centralizados em constantes, evitando strings mágicas espalhadas.

## 4. React e Next.js

### 4.1 Server Components por padrão

- Páginas e layouts são Server Components, salvo necessidade real de interação.
- `"use client"` deve ficar na menor folha possível.
- Não marcar um layout inteiro como cliente para usar um único botão interativo.
- Importar `server-only` em módulos que acessam banco, segredos, `service_role` ou APIs internas.
- Nunca importar módulos `server-only` em Client Components.
- Não passar objetos grandes, funções ou dados sensíveis do servidor para o cliente.
- Preferir composição com `children` para manter Server Components dentro de wrappers cliente.

### 4.2 Acesso a dados

- Leitura em Server Components deve passar por queries de feature ou serviços, nunca por chamada direta ao Supabase no JSX.
- Não usar `useEffect` para buscar dados que podem ser lidos no servidor.
- Usar `Suspense` para dados dinâmicos e `loading.tsx` para estados de carregamento de rota.
- Usar `error.tsx` e `not-found.tsx` para tratar falhas e ausência de recursos.
- Em Next.js 16, `cookies()`, `headers()`, `params` e `searchParams` são assíncronos. Tratar como `Promise` e usar `await`.
- Usar os helpers gerados `PageProps` e `LayoutProps` para rotas tipadas quando disponíveis, em vez de redeclarar manualmente tipos de rota.
- Não criar `fetch` interno para consumir a própria aplicação quando uma query de servidor resolve o problema.

### 4.3 Cache

- O projeto usa Cache Components. Usar `use cache` e `cacheLife` somente em dados públicos e não personalizados.
- Nunca cachear sessão, carrinho autenticado, pedido, orçamento, dados administrativos ou qualquer conteúdo por usuário.
- Invalidar caches após mutações com `revalidateTag` e/ou `revalidatePath`.
- Não criar cache em memória global; o ambiente pode ser serverless.
- Definir tags de cache por domínio e documentar a invalidação.

### 4.4 Server Actions

- Toda Server Action deve:
  1. Extrair e validar a entrada com Zod.
  2. Verificar sessão e autorização no servidor.
  3. Chamar um serviço de domínio quando houver regra de negócio.
  4. Invalidar caches afetados.
  5. Retornar um `ActionResult` tipado.
- Server Actions são endpoints públicos. Nunca confiar em campos ocultos, preço enviado pelo cliente ou visibilidade de botão.
- Não colocar regra de negócio extensa na action; ela é uma camada de fronteira.
- Não retornar erros brutos do Supabase.
- Preferir `useActionState` para formulários simples.
- Usar React Hook Form quando houver validação cruzada, campos dinâmicos ou UX complexa; a validação do servidor permanece obrigatória.

### 4.5 Route Handlers

- Usar Route Handlers para webhooks, callbacks, downloads controlados e integrações externas.
- Validar método, assinatura, corpo e autorização.
- Manter o handler fino; a lógica vai para `src/services`.
- Webhooks devem ser idempotentes e tolerar reentrega.

### 4.6 Componentes

- Um componente deve ter uma responsabilidade visual clara.
- Evitar componentes com múltiplos papéis: busca de dados, formulário, tabela e modal no mesmo arquivo.
- Se um componente começa a acumular muitas props, considerar composição, `children` ou divisão por responsabilidade.
- Props devem ser mínimas e explícitas; evitar “boolean soup”.
- Usar variantes (`cva`/shadcn) em vez de condicionais de estilo repetidas.
- Componentes de apresentação não acessam banco nem serviços.
- Não criar wrappers de uma linha em torno de componentes shadcn sem valor real.
- Preferir composição a herança; React não deve usar herança de componentes.
- Não usar índice de array como `key` em listas dinâmicas.
- Garantir estados de vazio, carregamento e erro nas telas que os exigem.

### 4.7 Acessibilidade

- Usar HTML semântico (`button`, `a`, `form`, `label`, `nav`, `main`).
- Todo input deve ter `label` associado.
- Imagens precisam de `alt` significativo; imagens decorativas usam `alt=""`.
- Garantir foco visível e navegação por teclado.
- Não usar `div` clicável no lugar de `button`.
- Mensagens de erro devem ser anunciadas e associadas ao campo.
- Contraste e tamanhos devem atender à meta de acessibilidade definida no produto.

### 4.8 Estilo

- Usar Tailwind CSS com mobile-first.
- Preferir tokens e classes consistentes; evitar valores arbitrários sem necessidade.
- Centralizar a composição condicional de classes no utilitário `cn`.
- Não duplicar grandes blocos de classes; extrair variantes de componente quando fizer sentido.
- Não misturar CSS global com estilos locais sem critério.
- Manter a identidade visual pendente (PD-13) fora do código até ser definida; usar placeholders neutros.

## 5. Hooks

- Hooks só existem em Client Components ou em arquivos marcados como cliente.
- Nome sempre começa com `use`.
- Cada hook deve ter uma responsabilidade clara: estado, efeito, media query, formulário, etc.
- Não criar hook para lógica trivial usada uma única vez.
- Não buscar dados de servidor em hooks quando a informação puder ser renderizada no servidor.
- Efeitos devem ter cleanup quando necessário.
- Evitar `useEffect` para estado derivado; calcular durante a renderização.
- Evitar `useMemo`/`useCallback` prematuros; usar somente quando houver custo ou estabilidade de referência comprovados.
- Hooks compartilhados ficam em `src/hooks`; hooks específicos podem ficar na feature.
- Retornar objetos com nomes explícitos, evitando tuplas difíceis de ler.

## 6. Services e queries

### 6.1 `src/features/*/queries`

- Somente servidor.
- Leitura e mapeamento para DTO.
- Aplicam autorização quando o dado não for público.
- Não contêm JSX.
- Não recebem `FormData`; recebem parâmetros tipados e validados.
- Usam `cache()` do React para memoização por render quando fizer sentido.
- Retornam apenas os campos necessários.

### 6.2 `src/services/*`

- Somente servidor.
- Concentram mutações, transações, regras de negócio e orquestração entre entidades.
- Não contêm JSX nem parsing de formulário.
- Recebem entrada tipada já validada pela action.
- Explicitar pré-condições, transições de status e efeitos colaterais.
- Usar idempotência em operações críticas.
- Não acessar `process.env` diretamente; usar `src/lib/env/server.ts`.
- Não importar componentes de UI.
- Erros esperados de regra de negócio devem ser tipados (`DomainError`) e convertidos pela action em `ActionResult`. Erros inesperados devem ser logados e não vazar detalhes.
- Evitar dependência de estado global ou singleton mutável.

### 6.3 Limites entre query e service

- Leitura simples e segura: query da feature.
- Escrita, transação, cálculo de preço, conversão de orçamento, baixa de estoque, pagamento: service.
- Uma action pode chamar uma query? Normalmente não. A action deve chamar um service para mutação e revalidar.
- Uma página pode chamar múltiplas queries; evitar services para leitura pura sem regra.

## 7. Validação com Zod

- Zod é a fonte única de validação de entrada.
- Esquemas compartilhados ficam em `src/schemas`; esquemas específicos de uma feature ficam em `src/features/<feature>/schemas`.
- Não duplicar regras entre cliente e servidor; importar o mesmo esquema.
- Validar:
  - formulários e Server Actions;
  - `params` e `searchParams`;
  - payloads de webhook;
  - variáveis de ambiente;
  - respostas externas críticas.
- Usar `safeParse` nas fronteiras para retornar erros controlados.
- Normalizar com moderação: `trim`, lowercase de e-mail/slug, remoção de espaços. Não transformar valores de forma surpreendente.
- Mensagens de erro devem ser claras e em português quando exibidas ao usuário.
- Não usar validação apenas no cliente.
- Não confiar em tipo TypeScript como validação de runtime.

## 8. Tipos e DTOs

- Tipos gerados do banco representam a persistência, não a API da UI.
- DTOs devem ser explícitos e estáveis.
- Não retornar linhas completas do banco para Client Components.
- Não incluir segredos, tokens, `raw_payload`, notas internas ou dados de outros usuários em DTOs públicos.
- Tipos de domínio devem expressar estados válidos; usar uniões discriminadas para resultados e status.
- Evitar tipos opcionais em excesso; se um campo é obrigatório na regra, represente isso no tipo.
- Não usar `Partial<T>` como atalho para formulários; definir o contrato real.

## 9. Tratamento de erros

- Distinguir falha esperada de negócio de erro inesperado.
- Falhas esperadas: retornar `ActionResult` com código e mensagem amigável.
- Erros inesperados: registrar no servidor e retornar mensagem genérica.
- Não expor mensagens do PostgreSQL, stack traces, nomes de tabelas ou detalhes internos.
- Usar `notFound()` para recurso público inexistente quando a página deve renderizar 404.
- Usar `redirect()` para fluxos de autenticação e navegação pós-ação.
- Não engolir erros com `catch` vazio.
- Não usar `alert()` para erros de formulário.
- Erros de campo devem ser associados ao campo correspondente.
- Operações de rede com retry só quando forem idempotentes.
- Logs não podem conter senhas, tokens, cookies, arquivos ou dados pessoais desnecessários.

## 10. Segurança no código

- Toda Server Action e Route Handler verifica autenticação e autorização.
- Não confiar em dados enviados pelo cliente para preço, status, papel ou total.
- Usar o cliente Supabase do usuário e RLS para operações normais.
- `service_role` somente no servidor, com `server-only`, e apenas quando necessário.
- Validar uploads por tipo, tamanho, extensão e finalidade.
- Gerar nomes e caminhos de Storage no servidor.
- Não logar segredos ou conteúdo de arquivos.
- Não interpolar entrada do usuário em SQL; usar o client tipado/parametrizado.
- Sanitizar conteúdo rico quando existir.
- Manter dependências atualizadas e revisar vulnerabilidades.
- Nunca commitar `.env`, chaves, dumps ou dados reais de clientes.

## 11. Reutilização

Antes de criar algo novo, verificar:

1. Existe componente em `src/components/ui` ou `src/components`?
2. Existe utilitário em `src/utils` ou `src/lib/utils.ts`?
3. Existe esquema em `src/schemas` ou na feature?
4. Existe query/service que já resolve o caso?
5. Existe padrão de formulário, tabela, paginação ou feedback?

Regras:

- Extrair abstração após repetição real ou contrato claro, não por antecipação.
- Não criar “utils” genéricos sem domínio definido.
- Não duplicar consultas ou regras de preço.
- Não criar uma biblioteca paralela de componentes sobre o shadcn/ui.
- Preferir composição de componentes pequenos a componentes configuráveis por dezenas de props.
- Manter APIs públicas pequenas; não exportar detalhes internos de uma feature.

## 12. Clean Code e SOLID

- **SRP:** cada módulo deve ter um motivo claro para mudar.
- **OCP:** extensão por composição e variantes, não por condicionais crescentes.
- **ISP:** props e interfaces pequenas e específicas.
- **DIP:** depender de abstrações quando houver necessidade de teste ou troca de integração; não criar interfaces cerimoniais para tudo.
- Usar guard clauses e retorno antecipado.
- Evitar aninhamento profundo.
- Nomear conceitos do domínio, não detalhes de implementação.
- Eliminar números e strings mágicas; usar constantes.
- Comentários explicam **por que**, não **o que** o código já diz. Não comentar código óbvio.
- Não deixar código comentado, imports não usados ou variáveis mortas.
- Preferir funções puras em `src/utils`.
- Efeitos colaterais devem ficar nas bordas (actions, services, integrações).
- Evitar otimização prematura; medir antes.
- Não usar herança para reutilizar comportamento.

## 13. Imports e organização de arquivos

- Usar o alias `@/*`; após a migração para `src/`, ele deve apontar para `./src/*`.
- Ordem sugerida:
  1. Módulos do Node/Next/React.
  2. Bibliotecas externas.
  3. Módulos internos (`@/...`).
  4. Tipos.
  5. Estilos, se houver.
- Evitar barrels globais. Um `index.ts` por feature é aceitável apenas como API pública mínima.
- Não importar arquivos internos de outra feature.
- Imports circulares devem ser tratados como erro de arquitetura.
- Preferir exportações nomeadas; `default export` é reservado para páginas, layouts e convenções do Next.js.

## 14. Formulários

- Formulário simples: HTML semântico + Server Action + `useActionState`.
- Formulário complexo: React Hook Form + `zodResolver` + o mesmo esquema no servidor.
- Campos controlados apenas quando necessário.
- Exibir erros de campo e erro geral.
- Desabilitar envio durante submissão e indicar progresso.
- Não perder dados do usuário em erro de validação.
- Upload deve mostrar formato, tamanho e progresso, com validação server-side.
- Após sucesso, redirecionar ou limpar o formulário de forma explícita.

## 15. Testes

Ainda não há framework de testes instalado. Quando definido:

- Utilitários puros e esquemas Zod: testes unitários.
- Serviços e regras de negócio: testes de integração com banco de teste ou mocks controlados.
- Server Actions: testes de validação, autorização e resultado.
- Fluxos críticos: testes end-to-end (catálogo, compra, orçamento, aprovação, administração).
- RLS: testes com usuários visitante, cliente A, cliente B e administrador.
- Não criar testes frágeis acoplados a detalhes de implementação.
- Não considerar uma feature concluída sem os testes exigidos no `docs/DEVELOPMENT_WORKFLOW.md`.

## 16. Exemplos de referência

### 16.1 Action com validação e autorização

```ts
"use server";

export async function approveQuote(
  quoteId: string,
): Promise<ActionResult<void>> {
  const session = await requireAdmin();
  const input = quoteIdSchema.safeParse(quoteId);

  if (!input.success) {
    return { success: false, message: "Orçamento inválido." };
  }

  try {
    await approveQuoteService({ quoteId: input.data, actorId: session.userId });
    revalidatePath("/admin/orcamentos");
    return { success: true, data: undefined };
  } catch (error) {
    return toActionResult(error);
  }
}
```

O exemplo é ilustrativo: nomes e assinaturas devem seguir a implementação real e os serviços aprovados.

### 16.2 Componente com props mínimas

```tsx
type ProductPriceProps = {
  priceCents: number;
  compareAtPriceCents?: number;
  currency?: string;
};

export function ProductPrice({
  priceCents,
  compareAtPriceCents,
  currency = "BRL",
}: ProductPriceProps) {
  // renderização
}
```

### 16.3 Evitar

```tsx
// Ruim: componente cliente desnecessário, regra de preço no cliente e tipo frouxo.
"use client";

export default function Product({ data }: any) {
  const price = data.price * 1.1;
  return <div onClick={() => add(price)}>{data.name}</div>;
}
```

## 17. Checklist de código

- [ ] TypeScript estrito, sem `any` não justificado.
- [ ] Server Component por padrão; cliente somente quando necessário.
- [ ] Entrada validada com Zod no servidor.
- [ ] Sessão e autorização verificadas em toda mutação.
- [ ] Nenhum segredo ou dado sensível no cliente ou em logs.
- [ ] DTOs mínimos e sem dados internos.
- [ ] Componentes pequenos, reutilizáveis e acessíveis.
- [ ] Sem consultas duplicadas ou regra de preço no cliente.
- [ ] Cache invalidado após mutação.
- [ ] Erros esperados tratados; inesperados logados sem vazar detalhes.
- [ ] Testes aplicáveis adicionados.
- [ ] `npm run lint` e `npm run build` executados.
- [ ] Documentação atualizada quando a decisão ou o contrato mudar.
