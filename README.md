# LegisConform — Plataforma de Conformidade Legal & ESG

Primeira versão funcional (MVP do MVP) da plataforma descrita no DRS
(`docs/DRS_Software_Requisito_Legal.md`). Monólito modular em **Next.js**,
pensado para evoluir para os microsserviços do DRS sem retrabalho de domínio.

> Identidade visual portada 1:1 do planejamento em `docs/design-referencia.html`
> (estética editorial: papel quente, serif Fraunces, acento verde, seções §).

## Stack

| Camada | Tecnologia |
|---|---|
| Frontend + Backend | Next.js 15 (App Router) + React 19 + TypeScript |
| UI | CSS com design tokens do HTML de referência (`src/app/globals.css`) |
| Banco | PostgreSQL + Prisma |
| Auth | Sessão JWT em cookie httpOnly (jose) + bcrypt; RBAC por papel |
| Monitoramento | Script de coleta (cron) — Querido Diário / DOU / LexML |

## O que já existe nesta versão

- **Login por tipo de conta (RBAC).** Papéis: `ADMIN`, `JURIDICO`, `ANALISTA`,
  `GESTOR`, `AUDITOR`, `CLIENTE`. Middleware protege rotas e redireciona por
  papel (`src/middleware.ts`, `src/lib/rbac.ts`).
- **Portal Jurídico** (`/juridico`): fila de consultas priorizada por
  criticidade, resposta com nota interna/encerramento, e curadoria de
  **obrigações** (texto legal → tradução acessível + roteiro + evidências),
  com publicação controlada.
- **Ciclo de consultas** (`/consultas`): cliente/analista abre dúvida → jurídico
  responde → cliente vê só o que é público (notas internas ficam ocultas).
- **Portal do Cliente** (`/portal`): lista as obrigações publicadas (o que a
  empresa precisa cumprir) com evidências recomendadas. Upload de comprovação:
  próximo passo.
- **Dashboard** (`/dashboard`) e **Admin** (`/admin`) básicos.
- **Coletor de legislação** (`scripts/coleta-legislacao.ts`): cronjob que varre
  fontes oficiais e grava `Atualizacao` (degrada graciosamente se a fonte
  estiver indisponível).

## Como rodar

Pré-requisitos: Node 20+, Docker (para o Postgres) ou um PostgreSQL local.

```bash
# 1. Banco (via Docker)
docker run -d --name legisconform-db \
  -e POSTGRES_USER=legisconform -e POSTGRES_PASSWORD=legisconform \
  -e POSTGRES_DB=legisconform -p 5432:5432 postgres:16-alpine

# 2. Variáveis de ambiente
cp .env.example .env   # ajuste AUTH_SECRET (use uma string longa e aleatória)

# 3. Dependências + schema + dados de exemplo
npm install
npm run db:push
npm run db:seed

# 4. Desenvolvimento
npm run dev            # http://localhost:3000
```

### Usuários de teste (senha: `senha123`)

| Papel | E-mail |
|---|---|
| Administrador | `admin@legisconform.com.br` |
| Jurídico | `juridico@legisconform.com.br` |
| Analista | `analista@abc.com.br` |
| Gestor | `gestor@abc.com.br` |
| Auditor | `auditor@abc.com.br` |
| Cliente | `cliente@abc.com.br` |

### Monitoramento (cron)

```bash
npm run cron:legislacao
```

Agende via cron do sistema (ex.: diariamente às 06h):

```
0 6 * * *  cd /caminho/legisconform && npm run cron:legislacao >> /var/log/legisconform-cron.log 2>&1
```

## Fontes de legislação e alertas (pesquisa)

Estratégia híbrida, só com fontes **oficiais e gratuitas**:

| Fonte | Cobertura | Acesso | Uso |
|---|---|---|---|
| **LexML** | Normas federais/estaduais (URN padronizada) | API SRU (URL→XML) | Ficha da norma / busca |
| **Imprensa Nacional / DOU** | Publicações federais diárias | API da busca + dumps mensais | Cronjob diário federal |
| **Querido Diário** (OKBR) | Diários municipais (PDF→texto) | API pública REST | Cobertura municipal |
| **Câmara / Senado** | Proposições em tramitação | API REST (Swagger) | Antecipar mudanças (fase 2) |

> Nota: a API do Querido Diário pode exigir ajuste de endpoint/headers
> (retornou 403 em teste). A arquitetura do coletor já trata indisponibilidade;
> o ajuste fino do endpoint é tarefa de continuação.

## Próximos passos sugeridos

1. **Upload de evidências** no Portal do Cliente (S3/MinIO) — fecha o requisito
   de "documentos de comprovação".
2. **Diagnóstico de aplicabilidade (FDR / Módulo 4.1)** — motor de regras.
3. **Alertas de vencimento** (engine de prazos D-30/15/7/1) + notificações.
4. Ajustar o endpoint do Querido Diário e adicionar coletor do DOU.
5. Busca full-text com `tsvector` (Postgres) antes de migrar para Elasticsearch.

## Estrutura

```
src/
  app/
    login/                 # autenticação
    (app)/                 # área autenticada (layout com topbar + RBAC)
      dashboard/  juridico/  consultas/  portal/  admin/
    api/auth/              # login / logout
  components/              # topbar, app-shell
  lib/                     # db, auth, rbac, session-constants
  middleware.ts            # proteção de rotas por papel
prisma/                    # schema + seed
scripts/                   # coletor de legislação (cron)
docs/                      # DRS + HTML de design (referência)
```
