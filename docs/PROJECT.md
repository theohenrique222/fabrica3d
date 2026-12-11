# Fábrica 3D — Documentação do Produto

> Status: documentação inicial de produto. Este documento descreve o contexto, o escopo e as decisões de negócio conhecidas. Decisões ainda não tomadas estão marcadas explicitamente como pendentes em vez de serem presumidas.

## 1. Contexto de negócio

A Fábrica 3D é uma empresa real de impressão 3D. O site atual é apenas a base técnica de um projeto Next.js e será transformado em uma plataforma comercial híbrida, combinando:

- **E-commerce de produtos prontos ou configuráveis**, com catálogo, variações, preço, carrinho e checkout.
- **Solicitação de orçamento personalizado**, para peças sob demanda enviadas pelo cliente por imagem, STL ou 3MF.
- **Gestão operacional e comercial**, por meio de um painel administrativo para produtos, clientes, pedidos, orçamentos, estoque e portfólio.

A plataforma deve ser adequada a uso comercial real, com segurança, rastreabilidade, consistência de dados e previsibilidade operacional. Não deve ser tratada como vitrine demonstrativa.

## 2. Objetivos

### 2.1 Objetivos de negócio

- Ampliar a conversão de interessados em pedidos e orçamentos.
- Reduzir o atendimento manual repetitivo, centralizando solicitações e histórico.
- Organizar o catálogo, o estoque e a produção em uma única base de dados.
- Dar previsibilidade ao cliente sobre orçamento, pagamento, produção e entrega.
- Construir uma base escalável para novos produtos, canais e serviços.

### 2.2 Objetivos técnicos

- Aplicação Next.js com App Router, TypeScript estrito e componentes de servidor por padrão.
- Supabase como fonte de verdade para autenticação, banco PostgreSQL e armazenamento de arquivos.
- Validação centralizada com Zod, formulários ergonômicos com React Hook Form quando houver interação complexa e componentes reutilizáveis baseados em shadcn/ui.
- Autorização aplicada no servidor e reforçada por Row Level Security (RLS).
- Estrutura modular por domínio de negócio, sem fragmentação excessiva.

## 3. Público-alvo

- **Clientes finais**: pessoas físicas que compram peças prontas, presentes, itens personalizados ou precisam de impressão sob demanda.
- **Profissionais e empresas**: arquitetos, designers, engenheiros, makers e pequenos negócios que enviam modelos para orçamento.
- **Operação interna**: responsáveis por atender orçamentos, atualizar catálogo, controlar estoque e acompanhar pedidos.

## 4. Papéis de usuário

| Papel | Descrição | Acesso esperado |
| --- | --- | --- |
| Visitante | Usuário não autenticado. | Catálogo, portfólio, conteúdo institucional, carrinho e solicitação de orçamento, conforme decisão de checkout/identificação. |
| Cliente | Usuário autenticado. | Compras, histórico de pedidos, acompanhamento, orçamentos, dados cadastrais e endereços. |
| Administrador | Usuário interno autorizado. | Gestão de catálogo, estoque, pedidos, orçamentos, clientes, portfólio e configurações operacionais. |

**Pendente:** definir se haverá um papel intermediário de operador/atendente com permissões limitadas. Até essa decisão, o MVP deve tratar apenas `cliente` e `administrador`, sem presumir uma hierarquia mais complexa.

## 5. Visão geral das funcionalidades

### 5.1 Loja

- Catálogo com categorias, busca, filtros, ordenação e paginação.
- Página de produto com imagens, descrição, variações, preço, disponibilidade e prazo estimado.
- Carrinho com atualização de quantidade e resumo de valores.
- Checkout com identificação do cliente, endereço, forma de entrega e pagamento.
- Criação de pedido com registro de itens, preços e dados do cliente no momento da compra.
- Acompanhamento de pedido pelo cliente autenticado.

### 5.2 Orçamentos personalizados

- Formulário de solicitação com descrição, requisitos, quantidade e prazo desejado.
- Upload de imagens de referência e arquivos STL/3MF.
- Protocolo de acompanhamento da solicitação.
- Análise administrativa, elaboração de proposta, aprovação, recusa, expiração e conversão em pedido.
- Histórico de status e comunicação registrada.

### 5.3 Conta do cliente

- Cadastro, login, recuperação de senha e logout.
- Atualização de dados pessoais e endereços.
- Histórico de pedidos e orçamentos.
- Acesso seguro aos próprios dados, sem exposição de informações de outros clientes.

### 5.4 Portfólio

- Exibição de projetos concluídos, com imagens, descrição, materiais e contexto.
- Publicação e ordenação pelo painel administrativo.

### 5.5 Administração

- Dashboard com indicadores operacionais e comerciais.
- CRUD de categorias, produtos, variações, imagens e portfólio.
- Gestão de pedidos, status, pagamentos e histórico.
- Gestão de orçamentos, arquivos, propostas e aprovação.
- Consulta de clientes e histórico de relacionamento.
- Controle de estoque e movimentações.
- Configurações operacionais que forem definidas no MVP.

## 6. Requisitos funcionais

Os identificadores são estáveis e devem ser referenciados em issues, testes e decisões futuras.

### 6.1 Catálogo e produtos

- **RF-CAT-01**: listar produtos publicados com paginação.
- **RF-CAT-02**: filtrar por categoria, faixa de preço, disponibilidade e atributos definidos.
- **RF-CAT-03**: buscar por nome, descrição e termos relevantes.
- **RF-CAT-04**: ordenar por relevância, novidade, preço e nome.
- **RF-CAT-05**: exibir categorias ativas e navegáveis.
- **RF-CAT-06**: permitir que o administrador crie, edite, publique, despublice e arquive produtos.
- **RF-CAT-07**: permitir que o administrador gerencie imagens, ordem e texto alternativo.
- **RF-CAT-08**: permitir variações de produto com preço, SKU e disponibilidade próprios, conforme regra de negócio definida.
- **RF-CAT-09**: exibir estado vazio e mensagens claras quando não houver resultados.

### 6.2 Carrinho e checkout

- **RF-CHK-01**: adicionar, remover e alterar a quantidade de itens no carrinho.
- **RF-CHK-02**: recalcular subtotal e total no servidor, nunca confiando apenas no cliente.
- **RF-CHK-03**: validar disponibilidade e preço vigente antes de criar o pedido.
- **RF-CHK-04**: coletar ou reutilizar endereço de entrega.
- **RF-CHK-05**: registrar os dados do cliente e dos itens como snapshot no pedido.
- **RF-CHK-06**: criar pedido com número único e status inicial definido.
- **RF-CHK-07**: registrar tentativa/confirmação de pagamento conforme provedor escolhido.
- **RF-CHK-08**: impedir duplicidade de pedido em reenvios e chamadas repetidas.
- **RF-CHK-09**: exibir confirmação e permitir acompanhamento posterior.

### 6.3 Orçamentos

- **RF-ORC-01**: receber solicitação com dados de contato, descrição, quantidade e prazo desejado.
- **RF-ORC-02**: receber imagens e arquivos STL/3MF com validação de tipo, tamanho e integridade.
- **RF-ORC-03**: gerar protocolo único e consultável.
- **RF-ORC-04**: permitir análise e atualização de status pelo administrador.
- **RF-ORC-05**: permitir registro de valor proposto, validade, observações e condições.
- **RF-ORC-06**: permitir aprovação, recusa e expiração com histórico.
- **RF-ORC-07**: converter orçamento aprovado em pedido preservando o preço e as condições acordadas.
- **RF-ORC-08**: restringir acesso aos arquivos e dados do orçamento ao cliente correto e à administração.
- **RF-ORC-09**: manter histórico imutável de mudanças de status.

### 6.4 Conta e autenticação

- **RF-CON-01**: cadastro e login com e-mail e senha, usando Supabase Auth.
- **RF-CON-02**: confirmação de e-mail e recuperação de senha.
- **RF-CON-03**: edição de perfil e endereços pelo próprio cliente.
- **RF-CON-04**: visualização de pedidos e orçamentos do próprio cliente.
- **RF-CON-05**: encerramento de sessão.
- **RF-CON-06**: bloqueio de acesso a rotas e dados de outros usuários.

### 6.5 Portfólio

- **RF-POR-01**: listar projetos publicados.
- **RF-POR-02**: exibir detalhes do projeto e galeria de imagens.
- **RF-POR-03**: permitir publicação, edição, despublicação e ordenação pelo administrador.

### 6.6 Administração

- **RF-ADM-01**: restringir o painel administrativo a usuários com papel autorizado.
- **RF-ADM-02**: listar e filtrar pedidos, orçamentos, clientes e produtos.
- **RF-ADM-03**: atualizar status de pedidos e orçamentos com registro de histórico.
- **RF-ADM-04**: controlar estoque e registrar movimentações auditáveis.
- **RF-ADM-05**: visualizar indicadores básicos de operação e vendas.
- **RF-ADM-06**: gerenciar categorias e portfólio.
- **RF-ADM-07**: acessar arquivos de orçamento com controle de autorização.
- **RF-ADM-08**: manter rastreabilidade de alterações sensíveis.

## 7. Requisitos não funcionais

### 7.1 Segurança

- Toda entrada deve ser validada no servidor com Zod.
- Toda mutação deve verificar autenticação e autorização no servidor.
- RLS deve ser habilitado em todas as tabelas expostas e configurado com negação por padrão.
- A chave `service_role` do Supabase nunca pode ser exposta ao cliente.
- Uploads devem ser validados por tamanho, extensão, MIME type e finalidade; nomes e caminhos não podem ser controlados livremente pelo cliente.
- Segredos devem existir apenas em variáveis de ambiente e nunca em código versionado.
- Dados pessoais devem seguir a LGPD, com coleta mínima, finalidade explícita e política de retenção.

### 7.2 Desempenho e escalabilidade

- Páginas públicas devem priorizar renderização no servidor, cache seguro e envio mínimo de JavaScript.
- Consultas devem ser paginadas e usar índices adequados.
- Imagens devem usar otimização do Next.js e armazenamento adequado.
- Dados personalizados e administrativos não devem ser cacheados de forma compartilhada entre usuários.
- Metas numéricas de desempenho, disponibilidade e SLA ainda precisam ser definidas.

### 7.3 SEO e acessibilidade

- Páginas públicas devem ter metadados, títulos, descrições e URLs amigáveis.
- A navegação deve ser responsiva e funcional em dispositivos móveis.
- Componentes interativos devem ser acessíveis por teclado e leitores de tela.
- Meta inicial: conformidade com WCAG 2.1 AA nas jornadas principais, sujeita a auditoria.

### 7.4 Confiabilidade e operação

- Operações críticas devem ser idempotentes quando houver risco de reenvio.
- Históricos de status, preços e snapshots devem permitir auditoria.
- O banco deve ter backup e estratégia de restauração definidos antes da operação real.
- Erros devem ser registrados sem expor detalhes internos ao usuário.
- A aplicação deve ter ambientes separados de desenvolvimento, homologação e produção.

### 7.5 Manutenibilidade

- TypeScript estrito, sem `any` sem justificativa.
- Regras de negócio explícitas e centralizadas.
- Componentes e serviços reutilizáveis, sem duplicação de lógica.
- Documentação e decisões arquiteturais mantidas junto ao código.
- Dependências novas devem ter justificativa e aprovação.

## 8. Escopo do MVP

O MVP deve entregar uma operação comercial mínima viável, com as jornadas principais completas e seguras.

### 8.1 Incluído no MVP

- Catálogo, categorias, busca, filtros e página de produto.
- Variações e preços definidos conforme regra de negócio aprovada.
- Carrinho e checkout com criação de pedido.
- Conta do cliente, autenticação e acompanhamento de pedidos.
- Solicitação de orçamento com upload de imagens e STL/3MF.
- Gestão administrativa de orçamentos, incluindo proposta, aprovação e conversão em pedido.
- Gestão administrativa de produtos, categorias, pedidos, clientes e estoque.
- Portfólio gerenciável.
- Painel administrativo protegido.
- Layout responsivo, SEO básico e acessibilidade das jornadas principais.

### 8.2 Dependências e bloqueios do MVP

- O provedor de pagamento e os meios aceitos precisam ser definidos antes da implementação do checkout.
- A regra de frete, retirada e prazo de entrega precisa ser definida antes do checkout.
- A política de estoque e de produção sob demanda precisa ser definida antes da validação de disponibilidade.
- O fluxo de aprovação de orçamento e a validade da proposta precisam ser confirmados.
- Limites de upload, formatos aceitos e retenção de arquivos precisam ser aprovados.
- A estratégia de comunicação (e-mail, WhatsApp ou ambos) precisa ser definida.

## 9. Fora do MVP e melhorias futuras

- Integração com múltiplos provedores de pagamento e antifraude.
- Cálculo automático de frete com transportadoras.
- Cupons, promoções e programas de fidelidade.
- Avaliações e comentários de produtos.
- Lista de desejos.
- Notificações transacionais e automações de marketing.
- Área de produção com fila, etapas e alocação de máquinas.
- Recompra rápida de arquivos já enviados.
- Chat ou mensagens dentro do orçamento.
- Blog e biblioteca de conteúdo.
- Multilíngue e multicurrency.
- Relatórios avançados e integrações fiscais/ERP.
- Aplicativo ou PWA.
- Programa de indicação e área para parceiros.

## 10. Decisões pendentes

As decisões abaixo não devem ser inventadas durante a implementação. Cada uma deve ser registrada e aprovada antes de afetar código, banco ou UX.

| ID | Decisão pendente | Impacto |
| --- | --- | --- |
| PD-01 | Provedor de pagamento e meios aceitos (Pix, cartão, boleto, pagamento manual). | Checkout, pedidos, conciliação e status de pagamento. |
| PD-02 | Regras de frete, retirada, prazo e cálculo. | Checkout, pedidos e comunicação. |
| PD-03 | Política de impostos, nota fiscal e arredondamento. | Preços, pedidos, dados fiscais do cliente e obrigações legais. |
| PD-04 | Regra de variações: quais atributos existem e como afetam preço/estoque. | Catálogo, banco e carrinho. |
| PD-05 | Política de estoque: disponibilidade, reserva, produção sob demanda e esgotado. | Catálogo, carrinho e inventário. |
| PD-06 | Checkout permitido para visitante ou somente autenticado. | Autenticação, carrinho e criação de pedido. |
| PD-07 | Fluxo completo de orçamento: estados, prazos, validade e aprovação. | Banco, painel e comunicação. |
| PD-08 | Limites de upload, formatos, tamanho máximo e retenção. | Storage, segurança e UX. |
| PD-09 | Canais de notificação e templates. | Autenticação, pedidos e orçamentos. |
| PD-10 | Papéis internos e permissões granulares. | Autorização e painel administrativo. |
| PD-11 | Política de cancelamento, estorno e reembolso. | Pedidos, pagamentos e histórico. |
| PD-12 | Estratégia de LGPD: bases legais, retenção, exclusão e consentimento. | Privacidade, banco e operação. |
| PD-13 | Identidade visual, tom de voz e conteúdo institucional. | UI, marca e comunicação. |
| PD-14 | Domínio, ambientes e estratégia de deploy. | Infraestrutura e configuração. |

## 11. Métricas de sucesso

As métricas abaixo são candidatas e dependem de instrumentação e aprovação do negócio:

- Taxa de conversão de visitantes em pedidos.
- Taxa de solicitações de orçamento concluídas.
- Tempo médio de resposta a orçamentos.
- Taxa de aprovação de orçamentos.
- Ticket médio.
- Pedidos por cliente e recompra.
- Abandono de carrinho.
- Tempo de produção e cumprimento de prazo.
- Erros operacionais e retrabalho.
- Satisfação do cliente.

## 12. Glossário

- **Produto**: item comercializável exibido no catálogo.
- **Variação**: combinação específica de atributos de um produto, com SKU, preço e estoque próprios quando aplicável.
- **Pedido**: compromisso comercial criado a partir do carrinho ou de um orçamento aprovado.
- **Orçamento (quote)**: solicitação de precificação personalizada, sujeita a análise e aprovação.
- **Snapshot**: cópia de dados relevantes no momento da transação, preservando o histórico mesmo que o cadastro original mude.
- **RLS**: Row Level Security do PostgreSQL/Supabase, usada para restringir acesso por linha.
- **DAL**: Data Access Layer, camada interna de acesso a dados com autorização e retorno de dados mínimos.
