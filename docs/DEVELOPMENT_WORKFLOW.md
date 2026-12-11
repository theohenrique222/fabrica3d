# Fábrica 3D — Fluxo de Desenvolvimento

> Este documento define como planejar, implementar, testar, revisar e entregar mudanças na Fábrica 3D. Ele se aplica a desenvolvimento humano e assistido por IA.

## 1. Objetivo

Manter entregas pequenas, seguras, revisáveis e consistentes com a arquitetura, sem introduzir decisões de negócio não aprovadas.

## 2. Estado atual do repositório

Comandos existentes no `package.json`:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Observações:

- Não existe script de typecheck separado; o TypeScript é validado pelo build e pelo editor.
- Não existe framework de testes instalado nem script de teste.
- Não existem migrações de banco.
- Supabase, Zod, React Hook Form e shadcn/ui ainda não são dependências diretas.
- Não inventar comandos, scripts ou ferramentas que não existam. Se um comando for necessário, propor sua criação e obter aprovação.

Antes de implementar, o desenvolvedor ou agente deve ler `AGENTS.md` e os documentos relevantes em `docs/`.

## 3. Fluxo de implementação de uma feature

### Etapa 0 — Entender o escopo

- Ler o requisito funcional correspondente em `docs/PROJECT.md`.
- Verificar decisões pendentes relacionadas. Se a implementação depender de uma decisão não tomada, **parar e perguntar**.
- Identificar impactos em banco, autenticação, autorização, Storage, cache e UX.
- Verificar se existe código, componente, query, serviço ou esquema reutilizável.

### Etapa 1 — Definir critérios de aceite

Antes de codar, descrever de forma verificável:

- O que o usuário consegue fazer.
- Quais são os estados de sucesso, erro, vazio e carregamento.
- Quais dados entram e saem.
- Quais permissões são necessárias.
- Quais regras de negócio são aplicadas no servidor.
- Como a mudança será testada.

Se o critério depender de uma decisão de negócio ainda aberta, registrar a pendência e não presumir.

### Etapa 2 — Modelar dados e contratos

- Verificar se o modelo em `docs/DATABASE.md` já cobre o caso.
- Se houver mudança de schema, obter aprovação antes de criar migração.
- Definir o esquema Zod de entrada.
- Definir o DTO de saída.
- Definir códigos de erro de domínio.
- Definir transições de status e efeitos colaterais.
- Definir permissões e políticas RLS necessárias.

### Etapa 3 — Planejar uma fatia vertical

Preferir entregas verticais pequenas:

```text
Schema -> query/service -> action/route handler -> UI -> teste -> documentação
```

Evitar começar por uma tela que dependa de regras ainda não modeladas. Não criar abstrações para casos hipotéticos.

### Etapa 4 — Implementar o servidor primeiro

- Criar ou ajustar o esquema Zod.
- Criar query de leitura ou serviço de mutação.
- Implementar validação, autorização e transação necessárias.
- Criar a Server Action ou Route Handler fina.
- Definir invalidação de cache.
- Não retornar dados internos ou mensagens brutas do banco.

### Etapa 5 — Implementar a interface

- Página/layout como Server Component.
- Isolar interação em Client Components pequenos.
- Implementar estados de carregamento, vazio, erro e sucesso.
- Garantir responsividade e acessibilidade.
- Reutilizar componentes existentes e shadcn/ui.
- Não duplicar validação ou regra de preço no cliente.

### Etapa 6 — Testar

- Aplicar a matriz da seção 5.
- Testar manualmente o fluxo completo em ambiente local.
- Verificar autorização com usuário não autenticado, cliente comum e administrador.
- Verificar reenvio, duplo clique e idempotência quando aplicável.
- Não testar contra dados reais de produção.

### Etapa 7 — Atualizar documentação e decisões

Atualizar `docs/` quando houver:

- Novo requisito ou mudança de escopo.
- Nova entidade, campo, status ou relação.
- Nova decisão arquitetural.
- Novo fluxo de autorização.
- Nova dependência.
- Mudança de comando, ambiente ou processo.

Registrar decisões pendentes em vez de assimilá-las silenciosamente.

### Etapa 8 — Verificar e revisar

- Executar `npm run lint`.
- Executar `npm run build`.
- Revisar o diff completo.
- Remover código morto, logs temporários e mudanças não relacionadas.
- Abrir revisão com contexto, riscos e como testar.

## 4. Desenvolvimento assistido por IA

### 4.1 Regras para agentes

- Ler `AGENTS.md` e a documentação relevante antes de alterar código.
- Para Next.js, consultar a documentação instalada em `node_modules/next/dist/docs/`; esta versão tem convenções próprias.
- Inspecionar o projeto antes de assumir APIs, dependências ou estrutura.
- Não instalar pacotes sem autorização explícita.
- Não criar migrações de banco sem autorização explícita e modelo aprovado.
- Não implementar decisões de negócio pendentes.
- Não reescrever configurações existentes sem justificativa.
- Não fazer refatorações amplas fora do escopo.
- Não commitar, criar branch remota, abrir PR ou fazer push sem solicitação explícita.
- Não expor segredos, dados pessoais ou conteúdo de arquivos em logs.
- Não editar arquivos gerados (`next-env.d.ts`, `.next/`, tipos gerados do Supabase).
- Preservar os blocos gerados pelo `next dev` no `AGENTS.md`.
- Manter o diff pequeno e focado.
- Informar claramente o que foi alterado, o que foi verificado e o que ficou pendente.

### 4.2 Processo recomendado para o agente

1. **Inspecionar:** listar estrutura, dependências, scripts e arquivos relevantes.
2. **Planejar:** descrever o plano e as decisões necessárias.
3. **Perguntar:** interromper se houver decisão de negócio em aberto ou ambiguidade relevante.
4. **Implementar:** fazer a menor mudança coerente possível.
5. **Verificar:** executar lint/build e testes disponíveis; quando não existirem, informar.
6. **Revisar:** conferir diff, segurança, tipos, imports e arquivos não intencionais.
7. **Relatar:** resumo, verificações, riscos e pendências.

### 4.3 Template de solicitação para IA

```text
Contexto:
- Feature/requisito:
- Documentos relevantes:
- Restrições:

Objetivo:
- Resultado esperado:

Critérios de aceite:
- ...

Fora de escopo:
- ...

Verificação:
- Comandos disponíveis:
- O que deve ser checado:
```

### 4.4 O que um agente não deve fazer

- Inventar regras de frete, pagamento, imposto, estoque ou aprovação.
- Criar tabelas ou migrações sem aprovação.
- Instalar dependências “para facilitar”.
- Duplicar componentes ou consultas existentes.
- Usar `service_role` no cliente.
- Remover proteções de autorização para “fazer funcionar”.
- Alterar arquivos não relacionados.
- Declarar que testes passaram sem executá-los.
- Fazer commit ou push por conta própria.

## 5. Requisitos de teste

### 5.1 Lacuna atual

Não há runner de testes configurado. A primeira fase de implementação deve incluir a escolha e configuração da estratégia de testes. Até lá, nenhuma feature crítica deve ser considerada concluída apenas com verificação visual.

Sugestão a avaliar, sem decisão tomada:

- **Vitest** para unitários e integração de funções, esquemas e serviços.
- **Testing Library** para componentes e hooks.
- **Playwright** para fluxos end-to-end críticos.
- Testes SQL/pgTAP para RLS e constraints, se viável.

A escolha depende de aprovação e não deve ser tratada como instalada.

### 5.2 Matriz mínima

| Tipo de mudança | Testes esperados |
| --- | --- |
| Esquema Zod ou utilitário puro | Unitários de casos válidos, inválidos e limites. |
| Query/service | Integração com banco de teste ou mock controlado; autorização; DTO. |
| Server Action | Entrada inválida, não autenticado, sem permissão, sucesso e falha de domínio. |
| Route Handler/webhook | Assinatura inválida, payload inválido, duplicidade e sucesso. |
| Regra de preço/estoque | Cálculo, arredondamento, concorrência e snapshot. |
| RLS | Visitante, cliente A, cliente B e administrador. |
| Componente interativo | Comportamento acessível por teclado e estados de erro/carregamento. |
| Fluxo crítico | E2E de catálogo, carrinho/checkout, orçamento, aprovação e administração. |

### 5.3 Regras

- Não usar dados reais de produção em testes.
- Criar dados de teste isolados e determinísticos.
- Testar o comportamento, não detalhes internos frágeis.
- Cobrir caminho feliz, erros esperados, autorização e limites.
- Testes de RLS devem provar isolamento entre usuários.
- Testes de idempotência devem simular reenvio.
- Bug corrigido deve ganhar teste de regressão quando viável.
- Se um teste não puder ser escrito por falta de infraestrutura, registrar a lacuna explicitamente.

### 5.4 Verificação manual

Enquanto não houver automação suficiente, registrar no PR:

- Fluxo testado.
- Usuários/perfis usados.
- Navegadores/dispositivos, quando relevante.
- Resultado observado.
- Limitações da verificação.

## 6. Checklist de revisão de código

### 6.1 Escopo e produto

- [ ] A mudança atende ao requisito e aos critérios de aceite.
- [ ] Não inclui decisões de negócio não aprovadas.
- [ ] Não amplia o escopo sem justificativa.
- [ ] Textos de interface estão em português correto.
- [ ] Estados de sucesso, vazio, erro e carregamento foram tratados.

### 6.2 Arquitetura e organização

- [ ] Código está no diretório e na feature corretos.
- [ ] Rotas estão finas; regra de negócio está em serviços/queries.
- [ ] Componentes compartilhados foram reutilizados.
- [ ] Não há duplicação de query, regra ou validação.
- [ ] Não há dependência circular ou import de arquivo interno de outra feature.
- [ ] Não há abstração prematura ou wrapper desnecessário.
- [ ] Nomes seguem `docs/CODING_STANDARDS.md`.

### 6.3 TypeScript e qualidade

- [ ] Sem `any` não justificado.
- [ ] Sem `@ts-ignore` ou assertion insegura.
- [ ] Tipos de entrada e saída são explícitos.
- [ ] Sem código morto, imports não usados ou logs temporários.
- [ ] Funções e componentes têm responsabilidade clara.
- [ ] Comentários explicam decisões, não o óbvio.

### 6.4 Segurança

- [ ] Entrada validada no servidor com Zod.
- [ ] Sessão e autorização verificadas na ação/route/query.
- [ ] RLS considerada e testada quando aplicável.
- [ ] `service_role` não aparece no cliente.
- [ ] Nenhum segredo, token ou dado pessoal em log ou diff.
- [ ] Uploads validam tipo, tamanho e caminho.
- [ ] URLs de arquivos privados são assinadas e temporárias.
- [ ] Não há confiança em preço, status ou papel enviados pelo cliente.

### 6.5 Dados e integridade

- [ ] Operações críticas são transacionais ou idempotentes.
- [ ] Preços e totais são calculados no servidor.
- [ ] Snapshots históricos foram preservados.
- [ ] Status e históricos são consistentes.
- [ ] Constraints e índices necessários foram avaliados.
- [ ] Migração, se houver, foi aprovada, versionada e reversível.

### 6.6 Next.js e renderização

- [ ] Server Components por padrão; cliente apenas onde necessário.
- [ ] `params`, `searchParams`, cookies e headers tratados como assíncronos.
- [ ] `Suspense`, `loading`, `error` e `not-found` usados quando aplicável.
- [ ] Cache aplicado apenas a dados públicos e não personalizados.
- [ ] Cache invalidado após mutação.
- [ ] Imagens usam `next/image` e metadados apropriados.

### 6.7 Interface e acessibilidade

- [ ] Layout responsivo.
- [ ] Navegação por teclado e foco visível.
- [ ] Labels, `alt` e semântica correta.
- [ ] Mensagens de erro associadas aos campos.
- [ ] Não há `div` clicável no lugar de botão/link.
- [ ] Componentes reutilizáveis e variantes consistentes.

### 6.8 Testes e verificação

- [ ] Testes aplicáveis foram adicionados.
- [ ] `npm run lint` foi executado.
- [ ] `npm run build` foi executado.
- [ ] Verificação manual foi registrada quando necessária.
- [ ] Não há regressão conhecida.

### 6.9 Documentação e dependências

- [ ] Documentação atualizada quando necessário.
- [ ] Decisões pendentes registradas.
- [ ] Nenhuma dependência desnecessária adicionada.
- [ ] Lockfile atualizado apenas com mudanças intencionais.
- [ ] Nenhum arquivo gerado ou configuração alheia ao escopo foi alterado.

## 7. Git e commits

### 7.1 Branches

- Trabalhar em branches curtas a partir da branch principal.
- Nomear no formato `<tipo>/<descricao-curta>`:

```text
feat/catalog-filters
fix/quote-upload-validation
docs/database-status-history
refactor/order-total-calculation
test/auth-admin-access
```

- Uma branch deve representar uma mudança coesa.
- Sincronizar com a branch principal antes da revisão.
- Não fazer force push em branches compartilhadas.
- A estratégia de merge (squash, merge commit ou rebase) deve ser definida pelo time; em caso de dúvida, usar squash para manter o histórico legível.

### 7.2 Commits

- Commits pequenos e com uma intenção clara.
- Não misturar refatoração ampla com feature ou correção.
- Mensagens em **inglês**, seguindo Conventional Commits.
- Corpo do commit deve explicar o **porquê**, não repetir o diff.
- Não commitar segredos, `.env`, dumps, arquivos gerados ou dados de clientes.
- Não commitar alterações não relacionadas.

Formato:

```text
<type>(<scope>): <subject>

<body opcional>

<footer opcional>
```

Tipos permitidos:

| Tipo | Uso |
| --- | --- |
| `feat` | Nova funcionalidade. |
| `fix` | Correção de bug. |
| `docs` | Documentação. |
| `style` | Formatação sem mudança de comportamento. |
| `refactor` | Mudança interna sem alterar comportamento. |
| `perf` | Melhoria de desempenho. |
| `test` | Testes. |
| `build` | Build, dependências ou configuração de empacotamento. |
| `ci` | Pipeline de integração contínua. |
| `chore` | Manutenção que não se encaixa nas anteriores. |
| `revert` | Reversão de commit. |

Escopos sugeridos:

```text
catalog, cart, checkout, orders, quotes, auth, accounts,
portfolio, inventory, admin, db, ui, docs, config, deps
```

Exemplos:

```text
feat(catalog): add category and availability filters
fix(quotes): reject unsupported upload extensions
docs(database): document quote status transitions
refactor(orders): extract order total calculation
test(auth): cover admin route authorization
chore(deps): add approved Supabase packages
```

Mudança incompatível:

```text
feat(checkout)!: change order creation contract

BREAKING CHANGE: order creation now requires an idempotency key.
```

### 7.3 Pull requests

Um PR deve conter:

```text
## Contexto
Qual problema resolve e qual requisito atende.

## O que mudou
Resumo objetivo da implementação.

## Como testar
Passos, usuários/perfis e comandos.

## Decisões e pendências
Decisões tomadas e itens ainda abertos.

## Riscos e rollback
Impactos, migração e como reverter.

## Checklist
Itens relevantes de revisão e verificação.
```

Boas práticas:

- PRs pequenos e focados.
- Incluir evidências de verificação.
- Não abrir PR com conflitos conhecidos.
- Não solicitar revisão antes de lint/build.
- Responder comentários com mudanças ou justificativa.
- Não fazer merge sem aprovação e checks necessários.

## 8. Definition of Done

Uma entrega só está concluída quando:

- [ ] Critérios de aceite foram atendidos.
- [ ] Regras de negócio estão no servidor e documentadas quando necessário.
- [ ] Validação Zod cobre entradas relevantes.
- [ ] Autenticação, autorização e RLS foram verificadas.
- [ ] Não há dados sensíveis expostos.
- [ ] TypeScript estrito passa no build.
- [ ] `npm run lint` passa.
- [ ] `npm run build` passa.
- [ ] Testes aplicáveis foram adicionados e executados.
- [ ] Verificação manual foi registrada quando não houver automação.
- [ ] UI é responsiva e acessível nas jornadas afetadas.
- [ ] Estados de carregamento, vazio e erro foram tratados.
- [ ] Cache foi invalidado corretamente.
- [ ] Documentação e decisões pendentes foram atualizadas.
- [ ] Nenhuma dependência desnecessária foi adicionada.
- [ ] Nenhuma migração não aprovada foi criada.
- [ ] Diff não contém mudanças não relacionadas.
- [ ] Revisão aprovada.

## 9. Decisões arquiteturais e pendências

- Decisões que afetam mais de uma feature devem ser registradas em `docs/ARCHITECTURE.md` ou `docs/DATABASE.md`.
- Decisões de produto devem ser registradas em `docs/PROJECT.md`.
- Não resolver pendências por suposição durante a implementação.
- Se uma decisão for tomada, atualizar o documento correspondente e remover a marca de pendência.
- Se uma decisão for adiada, registrar o motivo, o impacto e quem precisa aprovar.

## 10. Ambientes e configuração

- `.env*` permanece na raiz do projeto.
- `.env.local` é para desenvolvimento local e não deve ser versionado.
- `.env.example` deve listar as variáveis necessárias sem valores reais.
- A configuração do Supabase deve ser documentada quando implementada.
- Mudanças de ambiente, deploy e domínio dependem de PD-14.
- Não usar credenciais de produção em desenvolvimento.
- Antes de rodar o projeto, confirmar se as variáveis necessárias existem.

## 11. Release e rollback

- Antes do deploy, executar lint, build e testes disponíveis.
- Migrações de banco devem ser revisadas, testadas em staging e preferencialmente compatíveis com a versão anterior da aplicação.
- Mudanças destrutivas de banco exigem backup e plano de rollback.
- Falhas em produção devem ser investigadas com logs, sem expor dados sensíveis.
- Um rollback de aplicação não deve deixar o banco em estado incompatível.
- A estratégia formal de release, ambientes e observabilidade ainda precisa ser definida.
