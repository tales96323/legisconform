# CLAUDE.md — LegisConform

Contexto de execução para retomar o desenvolvimento. Leia isto antes de programar.

## 1. O que é

**LegisConform** é um SaaS brasileiro de **gestão de requisitos legais, conformidade
regulatória e governança ESG**. Identifica obrigações legais aplicáveis a cada
empresa, monitora mudanças na legislação, gerencia evidências de cumprimento e
oferece um canal jurídico para tirar dúvidas de interpretação.

Esta é a **primeira versão funcional** (um "MVP do MVP"): um **monólito modular**
em Next.js, projetado para depois se decompor nos microsserviços do DRS **sem
retrabalho de domínio**. Não persiga a arquitetura completa do DRS de uma vez.

### Documentos de origem (em `docs/`)
- `DRS_Software_Requisito_Legal.md` — Documento de Requisitos (8 módulos, MoSCoW,
  modelo de dados, RNFs). É a fonte da verdade do **produto**.
- `design-referencia.html` — HTML de planejamento de onde a **identidade visual**
  foi portada. É a fonte da verdade do **design**.

## 2. Onde o código vive (IMPORTANTE)

- **Fonte canônica (armazenamento):**
  `/run/media/tales/3E2F-979C/Backup - Dell 7420/Gestao_ESG/legisconform`
  — drive de backup **exFAT**. É onde o projeto mora oficialmente, junto dos
  documentos originais do DRS.
- **exFAT não suporta symlinks**, então **o app NÃO roda a partir daí**
  (`npm`/Next/Prisma precisam de symlinks em `node_modules/.bin`, Prisma, etc.).
  `node_modules/` e `.next/` não existem nessa cópia (regeneráveis).
- **Para programar/rodar:** copie para um disco interno (btrfs), instale deps e
  rode lá. Ver §4. Ao terminar, sincronize as mudanças de volta para a fonte
  canônica no exFAT (ex.: `rsync -r --exclude node_modules --exclude .next`).

## 3. Stack

| Camada | Tecnologia | Observações |
|---|---|---|
| Front + Back | Next.js 15 (App Router) + React 19 + TypeScript | Server Components + Server Actions |
| UI | CSS puro com design tokens | `src/app/globals.css`. **Sem Tailwind** (fidelidade ao design editorial) |
| Banco | PostgreSQL 16 + Prisma 6 | Container Docker `legisconform-db` |
| Auth | JWT em cookie httpOnly (`jose`) + `bcryptjs` | Sessão própria, **não** NextAuth |
| Validação | `zod` | Em todas as Server Actions / rotas |
| Monitoramento | `tsx scripts/coleta-legislacao.ts` | Cronjob; fontes oficiais abertas |

## 4. Como rodar

```bash
# 0. Copiar do exFAT para um disco interno (NÃO rode a partir do exFAT)
mkdir -p ~/Projetos && cp -r \
  "/run/media/tales/3E2F-979C/Backup - Dell 7420/Gestao_ESG/legisconform" \
  ~/Projetos/ && cd ~/Projetos/legisconform

# Postgres (se o container não existir/estiver parado)
docker start legisconform-db 2>/dev/null || docker run -d --name legisconform-db \
  -e POSTGRES_USER=legisconform -e POSTGRES_PASSWORD=legisconform \
  -e POSTGRES_DB=legisconform -p 5432:5432 postgres:16-alpine

npm install          # primeira vez (regenera node_modules)
npm run db:push      # aplica o schema Prisma
npm run db:seed      # cria usuários/dados de exemplo (idempotente)
npm run dev          # http://localhost:3000
```

Scripts (`package.json`): `dev`, `build`, `start`, `db:push`, `db:seed`,
`db:studio`, `cron:legislacao`.

### Usuários de teste — senha `senha123`
`admin@legisconform.com.br` · `juridico@legisconform.com.br` ·
`analista@abc.com.br` · `gestor@abc.com.br` · `auditor@abc.com.br` ·
`cliente@abc.com.br`

### `.env` (não versionado)
`DATABASE_URL`, `AUTH_SECRET` (≥16 chars; gerar aleatório),
`QUERIDO_DIARIO_API`, `LEXML_SRU_ENDPOINT`. Ver `.env.example`.

## 5. Arquitetura e convenções

```
src/
  app/
    layout.tsx              # html lang=pt-BR + fontes (Fraunces/Inter/JetBrains Mono)
    globals.css             # DESIGN SYSTEM — tokens + componentes (.btn, .card, .list…)
    page.tsx                # raiz → redireciona p/ home do papel
    login/                  # página + form (client) de login
    api/auth/{login,logout} # rotas de autenticação
    (app)/                  # route group AUTENTICADO (não muda a URL)
      layout.tsx            # envolve tudo no <AppShell> (topbar + nav por papel)
      dashboard/  juridico/  consultas/  portal/  admin/
  components/
    app-shell.tsx           # server: lê sessão, define nav por papel
    topbar.tsx              # client: nav ativa (usePathname) + logout
  lib/
    db.ts                   # singleton PrismaClient
    auth.ts                 # server-only: hash/verify senha, criar/ler/destruir sessão (jose)
    rbac.ts                 # papéis, labels, HOME_POR_PAPEL, ACESSO_ROTA, podeAcessar()
    session-constants.ts    # nome do cookie/alg — SEM deps de servidor (seguro p/ edge)
  middleware.ts             # protege rotas + RBAC (roda no EDGE)
prisma/  schema.prisma  seed.ts
scripts/ coleta-legislacao.ts
docs/    DRS + design-referencia.html
```

### Regras importantes
- **Middleware roda no edge.** Só pode importar de `session-constants.ts` e `rbac.ts`.
  **Nunca** importe `auth.ts`/`db.ts`/Prisma/bcrypt no middleware (puxa
  `server-only`/bcrypt para o bundle edge). Já houve esse bug; mantenha separado.
- **`auth.ts` é `server-only`.** Use em Server Components, Server Actions e rotas.
- **Autorização em duas camadas:** o middleware bloqueia por prefixo de rota
  (`ACESSO_ROTA` em `rbac.ts`), mas **cada Server Action também revalida o papel**
  (ex.: `exigirJuridico()` em `juridico/actions.ts`). Mantenha as duas — middleware
  não cobre Server Actions invocadas diretamente.
- **Mutations = Server Actions** (`"use server"`) com validação `zod` e
  `revalidatePath`. Padrão de filtragem de visibilidade: respostas `interna`
  do jurídico nunca aparecem para o `CLIENTE` (filtrar na query).
- **pt-BR em tudo:** UI, nomes de campos no schema (`razaoSocial`, `criadoEm`),
  datas `DD/MM/AAAA` via `Intl.DateTimeFormat("pt-BR")`, moeda `R$`.

## 6. Modelo de papéis (RBAC)

| Papel | Home | Acesso |
|---|---|---|
| `ADMIN` | `/admin` | tudo |
| `JURIDICO` | `/juridico` | portal jurídico, obrigações, legislação, consultas |
| `ANALISTA` | `/dashboard` | dashboard, consultas, portal |
| `GESTOR` | `/dashboard` | dashboard, consultas |
| `AUDITOR` | `/dashboard` | dashboard, consultas |
| `CLIENTE` | `/portal` | portal (suas obrigações), suas consultas |

Mapa de rota→papéis em `src/lib/rbac.ts` (`ACESSO_ROTA`). Rotas não listadas são
liberadas para qualquer autenticado.

## 7. Modelo de dados (Prisma)

Núcleos implementados (subconjunto do modelo do DRS §6.1):
`Organizacao` → `Unidade` (tenant) · `Usuario` (com `Papel`) ·
`Legislacao` → `Obrigacao` (texto legal + tradução acessível + roteiro) ·
`Atualizacao` (monitoramento) · `Consulta` → `Resposta` (portal jurídico).

Enums: `Papel`, `Porte`, `Esfera`, `StatusNorma`, `Periodicidade`, `Criticidade`,
`StatusConsulta`, `TipoAtualizacao`.

Ainda **não** modelados (próximas fases do DRS): `PerfilRegulatorio`/FDR,
`Evidencia` (upload), `PlanoAcao`/PDCA, `Risco`, `Licenca`/`Condicionante`,
`Auditoria`/`Achado`, `Notificacao`.

## 8. Legislação e alertas (pesquisa consolidada)

Estratégia híbrida, só fontes **oficiais e gratuitas**:
- **LexML** (API SRU) — ficha/texto das normas federais e estaduais (URN).
- **DOU / Imprensa Nacional** — publicações federais diárias (API da busca + dumps).
- **Querido Diário** (OKBR, API REST) — diários **municipais** já em texto.
- **Câmara/Senado** (API REST) — proposições em tramitação (fase 2, antecipar mudanças).

`scripts/coleta-legislacao.ts` é o cronjob: varre por termos e grava `Atualizacao`
(idempotente; degrada se a fonte cair). Agendar via cron do sistema (ex. `0 6 * * *`).

> **Pendência conhecida:** a API do Querido Diário retornou **403** no teste.
> Adicionei `User-Agent`; pode ser preciso ajustar o host/endpoint
> (`queridodiario.ok.org.br/api` vs. subdomínio `api.`). Validar antes de confiar.

## 9. Design system (respeitar)

Tokens em `:root` de `globals.css`, portados do HTML:
`--ink #0E1116`, `--paper #FAF7F2`, `--accent #1B6B53`, serif **Fraunces** (títulos,
itálico = acento verde), sans **Inter**, mono **JetBrains Mono** (eyebrows/labels,
uppercase + letter-spacing). Componentes prontos: `.btn`/`.btn-ghost`, `.card`,
`.list`/`.list-row`, `.badge-*`, `.dot-*` (semáforo de criticidade), `.stat`,
`.field`/`.input`/`.textarea`/`.select`, `.page-header`/`.section-num` (§).
Estética: editorial/jornal, réguas (`.rule`), numeração de seções. **Reuse essas
classes** em telas novas em vez de criar estilos avulsos.

## 10. Estado atual e próximos passos

**Pronto e testado (build + smoke test de auth ok):** login por papel, Portal
Jurídico (fila de consultas + curadoria de obrigações), ciclo de consultas
cliente↔jurídico, Portal do Cliente (read-only), dashboard/admin básicos, coletor.

**Backlog sugerido (ordem):**
1. **Upload de evidências** no Portal do Cliente (S3/MinIO) + modelo `Evidencia`.
2. **FDR / Diagnóstico de aplicabilidade** (Módulo 4.1) + motor de regras.
3. **Alertas de vencimento** (engine D-30/15/7/1) + `Notificacao`.
4. Ajustar endpoint do Querido Diário + coletor do DOU.
5. Busca full-text com `tsvector` (Postgres) antes de cogitar Elasticsearch.
6. Telas de Riscos/Auditoria/Licenças (Módulos 4.5/4.7) e PDCA (4.4).

## 11. Gotchas
- **Fonte canônica vive no exFAT** (`Gestao_ESG/legisconform`), mas **não roda lá**
  (sem symlinks). Trabalhe numa cópia em disco interno e sincronize de volta (§2/§4).
- Postgres é um container Docker; se o `dev` falhar com erro de conexão,
  `docker start legisconform-db`.
- Não reintroduzir imports de servidor no `middleware.ts` (ver §5).
- `git init` feito, mas **ainda sem commit inicial**.
- A cópia no exFAT não tem `node_modules/`/`.next/` — `npm install` na cópia interna.
