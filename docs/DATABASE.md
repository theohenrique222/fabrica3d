# Fábrica 3D — Planejamento do Banco de Dados

> Este documento é um planejamento. **Nenhuma migração foi criada** e nenhum schema foi aplicado. O modelo deve ser revisado e aprovado antes da implementação. Decisões de negócio ainda abertas estão marcadas como pendentes.

## 1. Princípios

- Supabase PostgreSQL como fonte de verdade transacional.
- Schema `public` para tabelas de aplicação; `auth` e `storage` são gerenciados pelo Supabase.
- Chaves primárias `uuid` com `gen_random_uuid()`.
- Datas e horas em `timestamptz`, persistidas em UTC.
- Dinheiro em **centavos inteiros** (`integer`), com moeda explícita. Valores monetários nunca usam ponto flutuante no banco ou nas regras de negócio.
- Nomes de tabelas, colunas, índices e constraints em inglês, `snake_case`, tabelas no plural.
- Toda tabela exposta tem RLS habilitado e políticas explícitas.
- Operações críticas usam transação, constraints e idempotência.
- Históricos de pedido e orçamento são append-only.
- Produtos, pedidos e orçamentos históricos não dependem do cadastro atual para preservar preço e descrição.
- Exclusões físicas são evitadas em entidades transacionais. Catálogo usa arquivamento; pedidos e orçamentos são preservados.

## 2. Convenções de modelagem

### 2.1 Identificadores e tempo

- `id uuid primary key default gen_random_uuid()`.
- `created_at timestamptz not null default now()`.
- `updated_at timestamptz not null default now()`, atualizado por trigger.
- Históricos append-only possuem apenas `created_at`.
- Slugs, SKUs, números de pedido e protocolos têm restrição de unicidade.

### 2.2 Dinheiro

- Colunas terminam em `_cents` e são `integer` não negativo quando representarem preço.
- Moeda em `currency text not null default 'BRL'` com `char_length(currency) = 3`.
- Cálculos de subtotal, frete, desconto e total são feitos no servidor.
- A interface converte centavos para BRL apenas na apresentação.
- A fórmula final de total pode incluir impostos/taxas no futuro; enquanto isso, a integridade é garantida pela aplicação e por constraints básicas.

### 2.3 Status

- Usar enums PostgreSQL para estados controlados.
- Toda mudança de status de pedido ou orçamento gera uma linha no respectivo histórico.
- Transições inválidas são rejeitadas no serviço e, quando viável, também no banco.
- Enums só devem ser alterados por migração versionada.

### 2.4 Exclusão e arquivamento

| Entidade | Estratégia |
| --- | --- |
| `products` | Status `archived`; não excluir se houver referências. |
| `categories` | `is_active = false`; exclusão apenas sem produtos ou com reassociação aprovada. |
| `portfolio_projects` | Despublicar ou arquivar. |
| `orders`, `quotes`, `payments` | Nunca excluir fisicamente; usar status e retenção. |
| `profiles` | Exclusão/anonimização conforme LGPD e obrigações legais; pendente (PD-12). |
| `inventory_movements`, históricos | Append-only; nunca excluir. |

## 3. Visão geral das entidades

### 3.1 Núcleo de identidade

- `profiles`
- `addresses`

### 3.2 Catálogo e estoque

- `categories`
- `products`
- `product_variants`
- `product_images`
- `inventory_movements`

### 3.3 Compra

- `carts`
- `cart_items`
- `orders`
- `order_items`
- `order_status_history`
- `payments`

### 3.4 Orçamentos

- `quotes`
- `quote_files`
- `quote_status_history`

### 3.5 Conteúdo

- `portfolio_projects`
- `portfolio_images`

### 3.6 Suporte administrativo

- `audit_logs` (recomendada para rastrear ações sensíveis)

## 4. Relacionamentos principais

```text
auth.users 1───1 profiles
profiles 1───N addresses
profiles 1───N carts
profiles 1───N orders
profiles 1───N quotes

categories 1───N categories (parent_id)
categories 1───N products

products 1───N product_variants
products 1───N product_images

product_variants 1───N cart_items
product_variants 1───N order_items
product_variants 1───N inventory_movements

carts 1───N cart_items

orders 1───N order_items
orders 1───N payments
orders 1───N order_status_history

quotes 1───N quote_files
quotes 1───N quote_status_history
quotes 1───0..1 orders (orders.quote_id unique)

portfolio_projects 1───N portfolio_images
```

## 5. Entidades e campos

Os campos abaixo são uma proposta inicial. Tipos e constraints devem ser validados na migração.

### 5.1 `profiles`

Perfil de aplicação vinculado ao usuário do Supabase Auth.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK, FK `auth.users(id)` `ON DELETE CASCADE`. |
| `email` | `text` | Cópia sincronizada para listagens administrativas; e-mail de login continua em `auth.users`. |
| `full_name` | `text` | Obrigatório, tamanho mínimo validado pela aplicação. |
| `phone` | `text` | Opcional, normalizado pela aplicação. |
| `role` | `app_role` | `customer` ou `admin`; padrão `customer`. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

- O perfil é criado por trigger após insert em `auth.users` ou por fluxo server-side equivalente.
- `role` não pode ser alterado pelo próprio cliente.
- A cópia de `email` não é usada para autenticação. Sua sincronização deve ser definida na implementação.

### 5.2 `addresses`

Endereços reutilizáveis do cliente.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `profile_id` | `uuid` | FK `profiles(id)` `ON DELETE CASCADE`. |
| `label` | `text` | Ex.: Casa, Trabalho. |
| `recipient_name` | `text` | Obrigatório. |
| `phone` | `text` | Opcional. |
| `postal_code` | `text` | Obrigatório; validação de formato na aplicação. |
| `street` | `text` | Obrigatório. |
| `number` | `text` | Obrigatório. |
| `complement` | `text` | Opcional. |
| `district` | `text` | Obrigatório. |
| `city` | `text` | Obrigatório. |
| `state` | `char(2)` | Unidade federativa; validação na aplicação. |
| `country` | `char(2)` | Padrão `BR`. |
| `is_default` | `boolean` | Padrão `false`. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

- Índice parcial garante no máximo um endereço padrão por perfil.
- Endereços são mutáveis; pedidos guardam um snapshot próprio.

### 5.3 `categories`

Categorias do catálogo, com suporte a hierarquia.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `parent_id` | `uuid` | FK `categories(id)` `ON DELETE SET NULL`; opcional. |
| `name` | `text` | Obrigatório. |
| `slug` | `text` | Obrigatório, único, minúsculo. |
| `description` | `text` | Opcional. |
| `image_path` | `text` | Opcional; caminho no Storage. |
| `is_active` | `boolean` | Padrão `true`. |
| `sort_order` | `integer` | Padrão `0`. |
| `seo_title` | `text` | Opcional. |
| `seo_description` | `text` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

- A aplicação deve impedir ciclos na hierarquia.
- Categorias inativas não aparecem publicamente.

### 5.4 `products`

Produto comercializável.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `category_id` | `uuid` | FK `categories(id)` `ON DELETE RESTRICT`. |
| `name` | `text` | Obrigatório. |
| `slug` | `text` | Obrigatório, único. |
| `short_description` | `text` | Opcional. |
| `description` | `text` | Opcional; conteúdo rico deve ser sanitizado. |
| `status` | `product_status` | `draft`, `active`, `archived`; padrão `draft`. |
| `base_price_cents` | `integer` | Preço de referência; `>= 0`. |
| `compare_at_price_cents` | `integer` | Opcional; `>= 0` e, se informado, maior que o preço base. |
| `is_featured` | `boolean` | Padrão `false`. |
| `production_time_days` | `integer` | Opcional; `>= 0`. |
| `weight_grams` | `integer` | Opcional; `>= 0`. |
| `width_mm` | `integer` | Opcional. |
| `height_mm` | `integer` | Opcional. |
| `depth_mm` | `integer` | Opcional. |
| `seo_title` | `text` | Opcional. |
| `seo_description` | `text` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |
| `archived_at` | `timestamptz` | Opcional; preenchido ao arquivar. |

- Para consistência de carrinho, pedido e estoque, **todo produto vendável deve ter ao menos uma variação**. Um produto sem variação pode ser tratado com uma variação padrão criada automaticamente pelo serviço.
- `base_price_cents` é o preço exibido quando a variação não define preço próprio.
- Produtos arquivados não aparecem na loja, mas permanecem referenciados por pedidos históricos.

### 5.5 `product_variants`

Variação vendável de um produto.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `product_id` | `uuid` | FK `products(id)` `ON DELETE CASCADE`. |
| `name` | `text` | Obrigatório; nome legível da variação. |
| `sku` | `text` | Único globalmente. |
| `price_cents` | `integer` | Opcional; se nulo, usa `products.base_price_cents`. |
| `stock_quantity` | `integer` | Saldo atual cacheado; `>= 0`. |
| `low_stock_threshold` | `integer` | Padrão `0`; `>= 0`. |
| `attributes` | `jsonb` | Padrão `{}`; atributos como cor, material e acabamento. |
| `is_active` | `boolean` | Padrão `true`. |
| `sort_order` | `integer` | Padrão `0`. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

- `stock_quantity` é um valor corrente derivado/confirmado por movimentações. Alterações devem passar por serviço transacional, nunca por update direto do cliente.
- Atributos em `jsonb` são aceitáveis no MVP para variações simples. Se filtros ou regras complexas por atributo forem necessários, normalizar em tabelas próprias.
- A regra de reserva de estoque está pendente (PD-05). Até a definição, o serviço deve tratar a baixa de estoque de forma explícita e auditável.

### 5.6 `product_images`

Imagens do produto.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `product_id` | `uuid` | FK `products(id)` `ON DELETE CASCADE`. |
| `storage_path` | `text` | Obrigatório; caminho no bucket público. |
| `alt_text` | `text` | Obrigatório para acessibilidade. |
| `sort_order` | `integer` | Padrão `0`; a primeira imagem é a principal. |
| `created_at` | `timestamptz` | Obrigatório. |

### 5.7 `inventory_movements`

Histórico auditável de estoque.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `variant_id` | `uuid` | FK `product_variants(id)` `ON DELETE RESTRICT`. |
| `movement_type` | `inventory_movement_type` | Tipo da movimentação. |
| `quantity_delta` | `integer` | Obrigatório; diferente de zero; positivo entrada, negativo saída. |
| `reason` | `text` | Obrigatório. |
| `order_id` | `uuid` | FK `orders(id)` `ON DELETE RESTRICT`; opcional. |
| `quote_id` | `uuid` | FK `quotes(id)` `ON DELETE RESTRICT`; opcional. |
| `created_by` | `uuid` | FK `profiles(id)` `ON DELETE SET NULL`; nulo para sistema. |
| `note` | `text` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |

- Tabela append-only. Não atualizar nem excluir.
- `stock_quantity` deve ser atualizado na mesma transação da movimentação.
- Ajustes manuais exigem justificativa.
- Movimentações de reserva/liberação só devem ser usadas se a política de reserva for aprovada.

### 5.8 `carts`

Carrinho persistente.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `profile_id` | `uuid` | FK `profiles(id)` `ON DELETE CASCADE`; opcional. |
| `anonymous_token_hash` | `text` | Opcional; hash do token do carrinho anônimo, nunca o token bruto. |
| `status` | `cart_status` | `active`, `converted`, `abandoned`, `expired`; padrão `active`. |
| `currency` | `text` | Padrão `BRL`. |
| `expires_at` | `timestamptz` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

- Constraint garante que o carrinho tem `profile_id` **ou** `anonymous_token_hash`, não ambos.
- Índice único parcial permite um carrinho ativo por perfil e um por token anônimo.
- A estratégia de carrinho anônimo e checkout de visitante está pendente (PD-06).

### 5.9 `cart_items`

Itens do carrinho.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `cart_id` | `uuid` | FK `carts(id)` `ON DELETE CASCADE`. |
| `variant_id` | `uuid` | FK `product_variants(id)` `ON DELETE RESTRICT`. |
| `quantity` | `integer` | `> 0`. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

- Índice único em `(cart_id, variant_id)`.
- O carrinho não é fonte de preço histórico. O preço é recalculado no checkout com os dados vigentes.
- O checkout revalida disponibilidade antes de criar o pedido.

### 5.10 `orders`

Pedido comercial.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `order_number` | `text` | Único; formato a definir. |
| `profile_id` | `uuid` | FK `profiles(id)` `ON DELETE SET NULL`; nulo se checkout de visitante for permitido. |
| `quote_id` | `uuid` | FK `quotes(id)` `ON DELETE RESTRICT`; único; opcional. |
| `source` | `order_source` | `storefront`, `quote`, `admin`; padrão `storefront`. |
| `customer_name` | `text` | Snapshot; obrigatório. |
| `customer_email` | `text` | Snapshot; obrigatório. |
| `customer_phone` | `text` | Snapshot; opcional. |
| `status` | `order_status` | Estado logístico/comercial do pedido. |
| `payment_status` | `payment_status` | Estado financeiro separado. |
| `subtotal_cents` | `integer` | `>= 0`. |
| `shipping_cents` | `integer` | `>= 0`; padrão `0`. |
| `discount_cents` | `integer` | `>= 0`; padrão `0`. |
| `total_cents` | `integer` | `>= 0`; calculado no servidor. |
| `currency` | `text` | Padrão `BRL`. |
| `shipping_method` | `text` | Snapshot; opcional. |
| `shipping_address` | `jsonb` | Snapshot imutável do endereço; obrigatório quando houver entrega. |
| `customer_notes` | `text` | Opcional. |
| `internal_notes` | `text` | Opcional; visível apenas para administração. |
| `placed_at` | `timestamptz` | Momento da confirmação comercial. |
| `cancelled_at` | `timestamptz` | Opcional. |
| `cancellation_reason` | `text` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

- `total_cents` não deve ser recalculado a partir do catálogo atual.
- A fórmula de total pode evoluir com impostos e taxas; a regra deve ser explícita e testada.
- Pedidos não são excluídos fisicamente.
- A conversão de orçamento cria o pedido e atualiza o status do orçamento na mesma operação transacional.

### 5.11 `order_items`

Itens e snapshots do pedido.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `order_id` | `uuid` | FK `orders(id)` `ON DELETE CASCADE`. |
| `product_id` | `uuid` | FK `products(id)` `ON DELETE SET NULL`; opcional. |
| `variant_id` | `uuid` | FK `product_variants(id)` `ON DELETE SET NULL`; opcional. |
| `product_name` | `text` | Snapshot; obrigatório. |
| `variant_name` | `text` | Snapshot; opcional. |
| `sku` | `text` | Snapshot; opcional. |
| `unit_price_cents` | `integer` | `>= 0`. |
| `quantity` | `integer` | `> 0`. |
| `line_total_cents` | `integer` | `>= 0`; deve corresponder a `unit_price_cents * quantity`. |
| `customizations` | `jsonb` | Padrão `{}`; opções registradas no momento da compra. |
| `created_at` | `timestamptz` | Obrigatório. |

- `product_id` e `variant_id` são referências de rastreabilidade, não a fonte do preço histórico.
- Mesmo que o produto seja arquivado ou excluído, o item do pedido permanece íntegro.

### 5.12 `order_status_history`

Histórico de status do pedido.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `order_id` | `uuid` | FK `orders(id)` `ON DELETE CASCADE`. |
| `from_status` | `order_status` | Nulo apenas no registro inicial. |
| `to_status` | `order_status` | Obrigatório. |
| `changed_by` | `uuid` | FK `profiles(id)` `ON DELETE SET NULL`; nulo para sistema. |
| `note` | `text` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |

- Append-only. Sem update ou delete.
- Toda mudança de `orders.status` deve gerar um registro correspondente.
- O histórico não substitui o campo de status atual; ambos existem para consulta rápida e auditoria.

### 5.13 `payments`

Tentativas e confirmações de pagamento.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `order_id` | `uuid` | FK `orders(id)` `ON DELETE RESTRICT`. |
| `provider` | `text` | Provedor; a definir. |
| `provider_payment_id` | `text` | Identificador externo; único por provedor quando existir. |
| `status` | `payment_status` | Estado financeiro. |
| `amount_cents` | `integer` | `>= 0`. |
| `currency` | `text` | Padrão `BRL`. |
| `method` | `text` | Forma de pagamento; a definir. |
| `idempotency_key` | `text` | Único quando informado. |
| `raw_payload` | `jsonb` | Payload do provedor; sensível, acesso administrativo. |
| `paid_at` | `timestamptz` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

- O provedor, os métodos e o mapeamento de eventos estão pendentes (PD-01).
- Webhooks devem ser idempotentes.
- Dados brutos de pagamento não devem ser expostos ao cliente.

### 5.14 `quotes`

Solicitação de orçamento personalizado.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `protocol` | `text` | Único; formato a definir. |
| `profile_id` | `uuid` | FK `profiles(id)` `ON DELETE SET NULL`; opcional para visitante. |
| `public_token_hash` | `text` | Opcional; hash do token de acompanhamento de visitante. |
| `customer_name` | `text` | Obrigatório. |
| `customer_email` | `text` | Obrigatório. |
| `customer_phone` | `text` | Opcional. |
| `title` | `text` | Obrigatório; resumo da solicitação. |
| `description` | `text` | Obrigatório; requisitos e detalhes. |
| `quantity` | `integer` | `> 0`. |
| `desired_deadline` | `date` | Opcional. |
| `status` | `quote_status` | Estado atual. |
| `quoted_price_cents` | `integer` | Opcional; `>= 0`. |
| `currency` | `text` | Padrão `BRL`. |
| `valid_until` | `timestamptz` | Opcional; validade da proposta. |
| `admin_notes` | `text` | Opcional; visível apenas para administração. |
| `customer_notes` | `text` | Opcional. |
| `rejection_reason` | `text` | Opcional. |
| `approved_at` | `timestamptz` | Opcional. |
| `rejected_at` | `timestamptz` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

- A proposta aprovada é preservada no pedido gerado; mudanças posteriores no orçamento não alteram o pedido.
- O acesso de visitante deve ser mediado por token seguro ou outro mecanismo aprovado, nunca por protocolo previsível sozinho.
- O fluxo completo de estados e prazos está pendente (PD-07).

### 5.15 `quote_files`

Arquivos enviados no orçamento.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `quote_id` | `uuid` | FK `quotes(id)` `ON DELETE CASCADE`. |
| `storage_path` | `text` | Único no bucket privado. |
| `original_name` | `text` | Nome original sanitizado para exibição. |
| `mime_type` | `text` | Obrigatório; validado no upload. |
| `size_bytes` | `bigint` | `> 0`. |
| `kind` | `quote_file_kind` | `image`, `model_3d`, `document`. |
| `checksum_sha256` | `text` | Opcional; recomendado para integridade. |
| `uploaded_by` | `uuid` | FK `profiles(id)` `ON DELETE SET NULL`; opcional. |
| `created_at` | `timestamptz` | Obrigatório. |

- Bucket privado.
- Limites de tamanho, formatos e retenção estão pendentes (PD-08).
- O nome do arquivo no Storage não deve usar diretamente o nome enviado pelo usuário.

### 5.16 `quote_status_history`

Histórico de status do orçamento.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `quote_id` | `uuid` | FK `quotes(id)` `ON DELETE CASCADE`. |
| `from_status` | `quote_status` | Nulo apenas no registro inicial. |
| `to_status` | `quote_status` | Obrigatório. |
| `changed_by` | `uuid` | FK `profiles(id)` `ON DELETE SET NULL`; nulo para sistema. |
| `note` | `text` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |

- Append-only.
- Toda mudança de `quotes.status` deve gerar um registro.
- A conversão em pedido registra a transição para `converted`.

### 5.17 `portfolio_projects`

Projetos concluídos exibidos no portfólio.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `title` | `text` | Obrigatório. |
| `slug` | `text` | Único. |
| `description` | `text` | Obrigatório. |
| `category_label` | `text` | Rótulo de apresentação; não é o catálogo de produtos. |
| `materials` | `text[]` | Opcional. |
| `completed_at` | `date` | Opcional. |
| `is_published` | `boolean` | Padrão `false`. |
| `sort_order` | `integer` | Padrão `0`. |
| `cover_image_path` | `text` | Opcional; caminho no Storage. |
| `seo_title` | `text` | Opcional. |
| `seo_description` | `text` | Opcional. |
| `created_at` | `timestamptz` | Obrigatório. |
| `updated_at` | `timestamptz` | Obrigatório. |

### 5.18 `portfolio_images`

Galeria do portfólio.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `project_id` | `uuid` | FK `portfolio_projects(id)` `ON DELETE CASCADE`. |
| `storage_path` | `text` | Obrigatório. |
| `alt_text` | `text` | Obrigatório. |
| `sort_order` | `integer` | Padrão `0`. |
| `created_at` | `timestamptz` | Obrigatório. |

### 5.19 `audit_logs`

Recomendada para rastrear ações administrativas sensíveis.

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | `uuid` | PK. |
| `actor_id` | `uuid` | FK `profiles(id)` `ON DELETE SET NULL`; opcional. |
| `action` | `text` | Ex.: `product.archive`, `order.status.update`. |
| `entity_type` | `text` | Ex.: `product`, `order`, `quote`. |
| `entity_id` | `uuid` | Opcional. |
| `metadata` | `jsonb` | Dados mínimos da alteração; sem segredos. |
| `created_at` | `timestamptz` | Obrigatório. |

- Append-only.
- Acesso apenas administrativo.
- A necessidade e a retenção devem ser confirmadas no MVP.

## 6. Enums propostos

```text
app_role: customer | admin
product_status: draft | active | archived
cart_status: active | converted | abandoned | expired
order_status: pending | confirmed | in_production | ready_for_shipping | shipped | delivered | cancelled
payment_status: pending | authorized | paid | failed | refunded | partially_refunded
order_source: storefront | quote | admin
quote_status: submitted | in_review | quoted | approved | rejected | expired | cancelled | converted
quote_file_kind: image | model_3d | document
inventory_movement_type: inbound | outbound | adjustment | reservation | release | return
```

Os nomes e a granularidade devem ser validados com a operação. Em especial:

- `app_role` pode precisar de papéis internos adicionais (PD-10).
- `order_status` separa o ciclo logístico do financeiro; não misturar `paid` com `delivered`.
- `quote_status` pode precisar de `changes_requested` ou estados de negociação (PD-07).
- `inventory_movement_type` inclui reserva/liberação apenas se essa política for adotada (PD-05).

## 7. Transições de status

### 7.1 Pedido

```text
pending ──> confirmed ──> in_production ──> ready_for_shipping ──> shipped ──> delivered
   │            │                │
   └────────────┴────────────────┴──> cancelled
```

- `pending`: pedido criado, aguardando confirmação/pagamento conforme o fluxo aprovado.
- `confirmed`: pedido aceito para produção.
- `in_production`: produção iniciada.
- `ready_for_shipping`: pronto para envio/retirada.
- `shipped`: enviado.
- `delivered`: entregue.
- `cancelled`: terminal, com motivo e histórico.
- `payment_status` evolui separadamente. Um pedido pode estar `pending` com pagamento `paid` até ser confirmado pelo processo operacional.
- Cancelamento após pagamento exige tratamento de estorno conforme PD-11.
- Reabertura de pedido entregue/cancelado não é permitida sem decisão explícita.

### 7.2 Pagamento

```text
pending ──> authorized ──> paid
   │            │            │
   └──> failed  └──> failed   └──> refunded | partially_refunded
```

- O mapeamento exato depende do provedor (PD-01).
- Eventos duplicados de webhook não podem duplicar pagamentos ou transições.

### 7.3 Orçamento

```text
submitted ──> in_review ──> quoted ──> approved ──> converted
     │             │           │
     │             │           ├──> rejected
     │             │           └──> expired
     └─────────────┴───────────┴──> cancelled
```

- `submitted`: solicitação recebida.
- `in_review`: em análise pela operação.
- `quoted`: proposta enviada ao cliente.
- `approved`: cliente aceitou a proposta.
- `converted`: pedido criado a partir da proposta.
- `rejected`: recusado pelo cliente ou pela operação, com motivo.
- `expired`: validade vencida.
- `cancelled`: cancelado antes da conversão.
- Toda transição registra autor, data e observação.
- A conversão em pedido deve ocorrer em transação com criação do pedido, itens, snapshot de preço e histórico.

## 8. Snapshots e histórico de preços

O sistema deve distinguir preço vigente de preço histórico.

| Momento | O que é persistido |
| --- | --- |
| Catálogo | Preço atual do produto/variação. |
| Carrinho | Apenas item e quantidade; preço é recalculado. |
| Checkout | Preço validado no servidor e copiado para o pedido. |
| Pedido | `order_items.unit_price_cents`, `line_total_cents`, nomes, SKU, quantidade, customizações. |
| Totais do pedido | `subtotal_cents`, `shipping_cents`, `discount_cents`, `total_cents` e moeda. |
| Endereço | Snapshot em `orders.shipping_address`. |
| Cliente | Nome, e-mail e telefone copiados para o pedido. |
| Orçamento aprovado | Preço e condições copiados para o pedido gerado. |
| Pagamento | Valor e moeda da tentativa/confirmação. |

Regras:

- Nunca recalcular o total histórico de um pedido a partir de `products` ou `product_variants`.
- Alterações posteriores de preço não afetam pedidos existentes.
- Produtos/variantes podem ser arquivados; referências históricas permanecem.
- Relatórios financeiros usam os valores do pedido e do pagamento, não o catálogo atual.

## 9. Integridade e concorrência

### 9.1 Constraints recomendadas

- FKs com `ON DELETE` explícito.
- `check` para quantidades positivas, tamanhos de arquivo e valores monetários não negativos.
- `check (line_total_cents = unit_price_cents * quantity)` em `order_items`.
- `check` de coerência de totais quando a fórmula estiver fechada.
- `unique` para `products.slug`, `categories.slug`, `product_variants.sku`, `orders.order_number`, `quotes.protocol`, `portfolio_projects.slug`.
- Índices únicos parciais para:
  - endereço padrão por perfil;
  - carrinho ativo por perfil ou token anônimo;
  - `orders.quote_id` quando não nulo;
  - `payments (provider, provider_payment_id)` quando não nulo.
- `check` garantindo que `carts` tenha exatamente um dos identificadores de dono.
- `check` garantindo `quantity_delta <> 0` em movimentações.

### 9.2 Concorrência de estoque e pedido

- A criação de pedido e a baixa de estoque devem ocorrer em uma transação no PostgreSQL, preferencialmente via função RPC ou serviço server-side com operação atômica.
- Evitar leitura seguida de escrita sem lock em estoque; usar `select ... for update` ou atualização condicional.
- A validação de disponibilidade deve ser refeita no momento da criação do pedido.
- Se reserva de estoque for adotada, definir expiração e liberação automática.
- Webhooks e checkout devem usar idempotência e constraints únicas.

### 9.3 Append-only

- `order_status_history`, `quote_status_history`, `inventory_movements` e `audit_logs` não devem permitir `UPDATE` ou `DELETE` pela aplicação.
- Revogar privilégios desnecessários e reforçar com RLS.
- Correções devem ser registradas como novos eventos, não como edição do histórico.

### 9.4 Tempo e fuso

- Persistir `timestamptz` em UTC.
- Formatar para `America/Sao_Paulo` apenas na apresentação, quando aplicável.
- `date` é usado apenas para datas sem hora, como prazo desejado e conclusão de projeto.

## 10. Estratégia de Row Level Security (RLS)

### 10.1 Regras gerais

- Habilitar RLS em todas as tabelas do schema `public`.
- Negar por padrão; criar políticas específicas para `anon`, `authenticated` e administração.
- Funções auxiliares de autorização devem ser `security definer`, `stable`, com `search_path` fixo (por exemplo, `public, pg_temp`).
- Evitar políticas que consultem a mesma tabela da política, o que pode causar recursão.
- `service_role` ignora RLS; usar somente no servidor e após autorização explícita.
- Operações de visitante (orçamento e carrinho anônimo) devem ser mediadas pelo servidor; não criar políticas anônimas amplas.
- Testar políticas com usuários reais de teste: visitante, cliente A, cliente B e administrador.

Função auxiliar conceitual:

```sql
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;
```

### 10.2 Matriz de acesso proposta

| Tabela | Visitante | Cliente autenticado | Administrador | Escrita |
| --- | --- | --- | --- | --- |
| `profiles` | Sem acesso | Select/update do próprio perfil (campos permitidos) | Acesso total | Próprio cliente apenas em campos não sensíveis; papel via servidor. |
| `addresses` | Sem acesso | CRUD dos próprios endereços | Leitura para suporte | Cliente autenticado; administração quando necessário. |
| `categories` | Select de ativas | Select de ativas | Acesso total | Administração via servidor. |
| `products` | Select de `active` | Select de `active` | Acesso total | Administração via servidor. |
| `product_variants` | Select de variantes ativas de produtos ativos | Idem | Acesso total | Administração via servidor. |
| `product_images` | Select de produtos ativos | Idem | Acesso total | Administração via servidor. |
| `inventory_movements` | Sem acesso | Sem acesso | Select | Servidor/administração; append-only. |
| `carts` | Sem acesso direto; servidor usa token | CRUD do próprio carrinho | Sem necessidade operacional | Servidor/cliente autenticado conforme política. |
| `cart_items` | Sem acesso direto | CRUD do próprio carrinho | Sem necessidade operacional | Servidor/cliente autenticado conforme política. |
| `orders` | Sem acesso | Select dos próprios pedidos | Acesso total | Servidor; cliente não altera status/valores. |
| `order_items` | Sem acesso | Select dos itens dos próprios pedidos | Acesso total | Servidor. |
| `order_status_history` | Sem acesso | Select do próprio pedido | Acesso total | Servidor/administração; append-only. |
| `payments` | Sem acesso | Sem acesso direto; status via pedido | Acesso total | Servidor; append-only/update controlado. |
| `quotes` | Sem acesso direto; servidor usa token | Select dos próprios orçamentos | Acesso total | Servidor para criação; administração para atualização. |
| `quote_files` | Sem acesso direto; URLs assinadas | Select dos arquivos dos próprios orçamentos | Acesso total | Servidor. |
| `quote_status_history` | Sem acesso | Select do próprio orçamento | Acesso total | Servidor/administração; append-only. |
| `portfolio_projects` | Select publicados | Select publicados | Acesso total | Administração via servidor. |
| `portfolio_images` | Select de projetos publicados | Idem | Acesso total | Administração via servidor. |
| `audit_logs` | Sem acesso | Sem acesso | Select | Servidor; append-only. |

### 10.3 Storage

Buckets propostos:

| Bucket | Visibilidade | Leitura | Escrita | Observação |
| --- | --- | --- | --- | --- |
| `product-images` | Público | Todos | Servidor/administração | Imagens otimizadas e com alt text no banco. |
| `portfolio-images` | Público | Todos | Servidor/administração | Idem. |
| `quote-files` | Privado | Dono do orçamento/admin via URL assinada | Servidor | Nunca expor URL pública permanente. |

- Políticas de `storage.objects` devem considerar o caminho e o vínculo com a entidade.
- Caminhos de orçamento devem começar pelo identificador do orçamento e nunca conter e-mail ou nome do cliente.
- Uploads anônimos não devem ter política ampla; usar URL assinada emitida após validação.
- Definir limite de tamanho por bucket quando os limites forem aprovados (PD-08).

## 11. Índices recomendados

Além das PKs e FKs:

- `products (status, category_id, created_at desc)`.
- `products (slug)` único.
- `product_variants (product_id, is_active)`.
- `product_variants (sku)` único.
- `categories (slug)` único, `categories (parent_id, sort_order)`.
- `product_images (product_id, sort_order)`.
- `cart_items (cart_id, variant_id)` único.
- `orders (profile_id, created_at desc)`.
- `orders (status, created_at desc)`.
- `orders (order_number)` único.
- `order_items (order_id)`.
- `order_status_history (order_id, created_at)`.
- `payments (order_id)`, `payments (provider, provider_payment_id)` único parcial.
- `quotes (profile_id, created_at desc)`.
- `quotes (status, created_at desc)`.
- `quotes (protocol)` único.
- `quote_files (quote_id)`.
- `quote_status_history (quote_id, created_at)`.
- `inventory_movements (variant_id, created_at desc)`.
- `portfolio_projects (is_published, sort_order)`.
- `portfolio_images (project_id, sort_order)`.
- Índices GIN em `product_variants.attributes` se filtros por atributo forem necessários.
- Busca textual em produtos deve ser definida (PD técnica); candidatos: `tsvector` + GIN ou `pg_trgm`.

## 12. Estratégia de migração

### 12.1 Ferramenta e organização

- Usar Supabase CLI com migrações SQL versionadas em `supabase/migrations/`.
- Nomear arquivos com timestamp e descrição, por exemplo `20260101120000_create_catalog.sql`.
- Manter funções, triggers, políticas RLS, buckets e seeds de desenvolvimento versionados.
- Nunca alterar uma migração já aplicada em ambiente compartilhado; criar uma nova.
- Evitar alterações feitas apenas pelo dashboard do Supabase em produção.
- Separar ambientes: local, homologação/staging e produção.
- Gerar tipos TypeScript após cada migração aprovada em `src/types/database.ts`.

### 12.2 Ordem inicial sugerida

1. Extensões necessárias e tipos enum.
2. `profiles` e trigger de criação a partir de `auth.users`.
3. `addresses`.
4. `categories`, `products`, `product_variants`, `product_images`.
5. `carts`, `cart_items`.
6. `quotes`, `quote_files`, `quote_status_history`.
7. `orders`, `order_items`, `order_status_history`, `payments`.
8. `inventory_movements`.
9. `portfolio_projects`, `portfolio_images`.
10. `audit_logs`.
11. Funções e triggers de `updated_at`, autorização e histórico.
12. Índices e constraints.
13. Habilitar RLS e criar políticas.
14. Buckets e políticas de Storage.
15. Seed local de desenvolvimento.
16. Geração dos tipos TypeScript.

A ordem exata será definida na primeira migração aprovada. Nenhuma migração deve ser criada antes da revisão do modelo.

### 12.3 Mudanças evolutivas

- Preferir migrações aditivas e compatíveis.
- Para renomear/remover colunas: expandir, preencher, migrar código, depois contrair em migração separada.
- Evitar `drop` destrutivo sem backup e plano de rollback.
- Alterações de enum: adicionar valores é simples; remover/renomear exige novo tipo e migração cuidadosa.
- Backfills devem ser idempotentes e testados em staging.
- Migrações de dados grandes devem ser separadas de mudanças de schema.
- Toda migração deve ser revisada por outra pessoa e testada em ambiente limpo.

### 12.4 Testes de banco

Antes de produção, validar:

- Criação e atualização de perfil.
- RLS para visitante, cliente A, cliente B e administrador.
- Isolamento de pedidos, orçamentos, arquivos e endereços.
- Transições válidas e inválidas de status.
- Conversão de orçamento em pedido.
- Concorrência de estoque.
- Idempotência de pagamentos/webhooks.
- Constraints de unicidade e integridade.
- Storage privado e URLs assinadas.

A ferramenta de teste de banco ainda não foi escolhida. Testes SQL/pgTAP podem ser avaliados, mas não estão instalados.

## 13. Decisões pendentes de banco

| ID | Decisão | Impacto |
| --- | --- | --- |
| DB-PD-01 | Formato de `order_number` e `quotes.protocol`. | Geração, unicidade e comunicação. |
| DB-PD-02 | Modelo de variações e atributos. | `product_variants`, filtros e carrinho. |
| DB-PD-03 | Política de reserva e baixa de estoque. | `inventory_movements` e concorrência. |
| DB-PD-04 | Checkout de visitante e carrinho anônimo. | `carts`, `orders`, RLS e tokens. |
| DB-PD-05 | Provedor de pagamento e mapeamento de eventos. | `payments`, webhooks e status. |
| DB-PD-06 | Fluxo e prazos do orçamento. | `quotes`, histórico e UX. |
| DB-PD-07 | Limites e formatos de arquivo. | `quote_files`, Storage e custos. |
| DB-PD-08 | Impostos, taxas, frete, fórmula do total e dados fiscais do cliente (CPF/CNPJ). | `orders`, constraints e snapshots fiscais. |
| DB-PD-09 | Política de cancelamento, estorno e reembolso. | Status e pagamentos. |
| DB-PD-10 | Retenção, anonimização e exclusão de dados pessoais. | `profiles`, pedidos, arquivos e LGPD. |
| DB-PD-11 | Necessidade e retenção de `audit_logs`. | Operação e auditoria. |
| DB-PD-12 | Estratégia de busca de produtos. | Índices e experiência de catálogo. |
