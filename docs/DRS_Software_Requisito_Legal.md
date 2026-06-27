# Documento de Requisitos de Software (DRS)

## Software de Requisito Legal — **LegisConform**

**Versão:** 1.0  
**Data:** 24 de abril de 2026  
**Classificação:** Confidencial  
**Padrão de Referência:** IEEE 830-1998 (Adaptado)

---

## Histórico de Revisões

| Versão | Data       | Autor                          | Descrição                                |
|--------|------------|--------------------------------|------------------------------------------|
| 1.0    | 24/04/2026 | Engenharia de Requisitos       | Criação inicial do documento             |

---

## Sumário

1. [Introdução](#1-introdução)
2. [Descrição Geral do Produto](#2-descrição-geral-do-produto)
3. [Análise Competitiva e Consolidação de Funcionalidades](#3-análise-competitiva-e-consolidação-de-funcionalidades)
4. [Requisitos Funcionais](#4-requisitos-funcionais-priorizados-com-moscow)
5. [Requisitos Não Funcionais](#5-requisitos-não-funcionais)
6. [Requisitos de Dados](#6-requisitos-de-dados)
7. [Restrições](#7-restrições)

---

# 1. Introdução

## 1.1. Propósito

Este Documento de Requisitos de Software (DRS) estabelece, de forma completa e não ambígua, os requisitos funcionais e não funcionais do **LegisConform** — uma plataforma de próxima geração para gestão de requisitos legais, conformidade regulatória e governança ESG no contexto brasileiro.

O documento destina-se a:

- **Stakeholders de negócio:** para validação do escopo e das prioridades;
- **Equipe de desenvolvimento:** como entrada direta para design de arquitetura, sprints e testes;
- **Equipe de qualidade (QA):** como base para elaboração de casos de teste e critérios de aceitação;
- **Auditores e consultores:** como referência de conformidade funcional.

## 1.2. Escopo do Sistema

O **LegisConform** é um software cloud-native, modular e integrável que consolida as melhores práticas e funcionalidades das principais soluções de requisito legal do mercado brasileiro — **GreenLegis**, **Ius Natura (CAL®)**, **SOGI (Verde Ghaia)** e **Lema Ambiental** — em uma plataforma unificada.

### Abrangência funcional:

- **Identificação inteligente** de requisitos legais aplicáveis por atividade, processo e localização;
- **Monitoramento contínuo** de atualizações normativas em todas as esferas federativas;
- **Gestão de obrigações** com tradução acessível, evidências e roteiro de conformidade;
- **Workflows de conformidade** com planos de ação, PDCA e análise de causa raiz;
- **Gestão de riscos e oportunidades** com matriz ISO 31000 e mapas de calor;
- **Dashboards executivos** com indicadores em tempo real e relatórios estratégicos;
- **Gestão de auditorias e licenças** com cronogramas e alertas de renovação;
- **Integração via API** com ERPs, sistemas de BI e consultoria jurídica sob demanda.

### Fora do escopo (v1.0):

- Gestão contábil e tributária;
- Gestão de contratos civis/comerciais não regulatórios;
- Inteligência artificial generativa para produção de pareceres jurídicos autônomos;
- Gestão de contencioso judicial.

## 1.3. Definições, Acrônimos e Abreviações

| Sigla/Termo       | Definição                                                                                                    |
|--------------------|--------------------------------------------------------------------------------------------------------------|
| **ESG**            | Environmental, Social and Governance — critérios ambientais, sociais e de governança corporativa             |
| **GRC**            | Governance, Risk and Compliance — governança, riscos e conformidade                                           |
| **LGPD**           | Lei Geral de Proteção de Dados (Lei nº 13.709/2018)                                                          |
| **LIRA**           | Levantamento Interno de Requisitos Aplicáveis (metodologia Verde Ghaia)                                      |
| **F.H.I**          | Formulário de Hipótese de Incidência (metodologia Ius Natura)                                                 |
| **PDCA**           | Plan-Do-Check-Act — ciclo de melhoria contínua                                                                |
| **API**            | Application Programming Interface — interface de programação de aplicações                                    |
| **DOU**            | Diário Oficial da União                                                                                       |
| **RBAC**           | Role-Based Access Control — controle de acesso baseado em papéis                                              |
| **SLA**            | Service Level Agreement — acordo de nível de serviço                                                          |
| **IaC**            | Infrastructure as Code — infraestrutura como código                                                           |
| **SST**            | Saúde e Segurança do Trabalho                                                                                 |
| **MoSCoW**         | Must, Should, Could, Won't — priorização de requisitos                                                        |
| **CNAE**           | Classificação Nacional de Atividades Econômicas                                                               |
| **TNC**            | Tratamento de Não Conformidades                                                                               |
| **AVCB**           | Auto de Vistoria do Corpo de Bombeiros                                                                        |
| **NR**             | Norma Regulamentadora (Ministério do Trabalho)                                                                |
| **CONAMA**         | Conselho Nacional do Meio Ambiente                                                                            |
| **DRS**            | Documento de Requisitos de Software                                                                           |
| **MVP**            | Minimum Viable Product — produto mínimo viável                                                                |

## 1.4. Referências Normativas e Frameworks

| Referência         | Descrição                                                                     |
|--------------------|-------------------------------------------------------------------------------|
| IEEE 830-1998      | Recommended Practice for Software Requirements Specifications                |
| ISO 9001:2015      | Sistemas de gestão da qualidade — Requisitos                                   |
| ISO 14001:2015     | Sistemas de gestão ambiental — Requisitos com orientações para uso            |
| ISO 45001:2018     | Sistemas de gestão de saúde e segurança ocupacional — Requisitos              |
| ISO 31000:2018     | Gestão de riscos — Diretrizes                                                  |
| ISO 37001:2016     | Sistemas de gestão antissuborno — Requisitos com orientações para uso         |
| ISO 27001:2022     | Sistemas de gestão da segurança da informação — Requisitos                    |
| ABNT NBR ISO 19011 | Diretrizes para auditoria de sistemas de gestão                                |
| Lei 13.709/2018    | Lei Geral de Proteção de Dados Pessoais (LGPD)                                |
| OWASP Top 10       | Principais vulnerabilidades de segurança em aplicações web                    |
| NIST SP 800-53     | Security and Privacy Controls for Information Systems and Organizations       |

## 1.5. Visão Geral do Documento

| Seção | Conteúdo                                                                             |
|-------|--------------------------------------------------------------------------------------|
| 1     | Introdução, escopo, definições e referências normativas                              |
| 2     | Descrição geral do produto, perfis de usuário e restrições                           |
| 3     | Análise competitiva detalhada e justificativa de consolidação de funcionalidades     |
| 4     | Requisitos funcionais detalhados e priorizados (MoSCoW) em 8 módulos                 |
| 5     | Requisitos não funcionais: usabilidade, desempenho, segurança e escalabilidade      |
| 6     | Requisitos de dados: modelo conceitual, LGPD e políticas de backup                  |
| 7     | Restrições tecnológicas, linguísticas e de infraestrutura                            |

---

# 2. Descrição Geral do Produto

## 2.1. Perspectiva do Produto

O **LegisConform** é uma plataforma **cloud-native**, projetada com arquitetura de **microsserviços** e entregue como **SaaS (Software as a Service)** multi-tenant. Não é uma evolução de nenhum produto existente, mas sim uma construção greenfield que consolida as melhores práticas identificadas no mercado.

```
┌──────────────────────────────────────────────────────────────────┐
│                      CAMADA DE APRESENTAÇÃO                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐    │
│  │ Web App  │ │ Mobile   │ │ Notific. │ │ Portal do        │    │
│  │ (SPA)    │ │ (PWA)    │ │ (E-mail) │ │ Consultor        │    │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────────┬─────────┘    │
│       └─────────────┴────────────┴────────────────┘              │
├──────────────────────────────────────────────────────────────────┤
│                      API GATEWAY (REST/GraphQL)                  │
├──────────────────────────────────────────────────────────────────┤
│                     CAMADA DE MICROSSERVIÇOS                     │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│  │ Intelig. │ │ Monitor.│ │ Obrig.  │ │ Workflow│ │ Riscos  │   │
│  │ Regulat. │ │ Contínuo│ │ Evidênc.│ │ PDCA    │ │ ISO31000│   │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐               │
│  │ Dashb.  │ │ Audit.  │ │ Integr. │ │ IAM /   │               │
│  │ Relat.  │ │ Licenças│ │ API     │ │ RBAC    │               │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘               │
├──────────────────────────────────────────────────────────────────┤
│                     CAMADA DE DADOS                               │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐    │
│  │PostgreSQL│ │Elastic   │ │ Redis    │ │ Object Storage   │    │
│  │(Relac.)  │ │Search    │ │ (Cache)  │ │ (Evidências/Docs)│    │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────────┘    │
├──────────────────────────────────────────────────────────────────┤
│              INFRAESTRUTURA (Kubernetes / IaC)                    │
│  ┌──────────────────────┐  ┌────────────────────────────┐        │
│  │ AWS / Azure / GCP    │  │ Observabilidade (Logs,     │        │
│  │ Multi-AZ / Failover  │  │ Métricas, Tracing)         │        │
│  └──────────────────────┘  └────────────────────────────┘        │
└──────────────────────────────────────────────────────────────────┘
```

### Integrações previstas:

- **ERPs:** SAP, TOTVS Protheus, Oracle ERP Cloud (via conectores REST);
- **Sistemas de BI:** Power BI, Tableau, Google Looker (via API/exportação);
- **Fontes legais:** DOU, Diários Oficiais Estaduais/Municipais, portais de agências reguladoras (IBAMA, ANVISA, ANP, ANA, ANEEL etc.);
- **E-mail/Mensageria:** SMTP, Microsoft Teams, Slack (via webhooks);
- **SSO:** SAML 2.0, OAuth 2.0 / OpenID Connect.

## 2.2. Resumo das Principais Capacidades

| # | Capacidade                              | Descrição Resumida                                                                    |
|---|------------------------------------------|---------------------------------------------------------------------------------------|
| C1 | Inteligência Regulatória                | Diagnóstico preciso de obrigações aplicáveis via questionário estruturado (F.H.I/CNAE) |
| C2 | Monitoramento Contínuo                  | Coleta e curadoria diária de atualizações normativas em todas as esferas              |
| C3 | Gestão de Obrigações                    | Tradução acessível, evidências recomendadas e roteiro de conformidade passo a passo   |
| C4 | Workflow de Conformidade                | Planos de ação com PDCA, análise de causa raiz e trilha de auditoria                  |
| C5 | Gestão de Riscos                        | Matriz ISO 31000, mapas de calor, priorização automática de criticidade               |
| C6 | Dashboards Estratégicos                 | Indicadores em tempo real, heatmaps, visão multiunidades e relatórios exportáveis     |
| C7 | Auditoria e Licenças                    | Programação de auditorias, gestão de não conformidades e controle de licenças         |
| C8 | Integração e Suporte Consultivo         | APIs RESTful, conectores ERP e canal direto com consultores jurídicos                 |

## 2.3. Perfis de Usuário

### 2.3.1. Analista de Conformidade

| Atributo              | Detalhe                                                                                |
|-----------------------|----------------------------------------------------------------------------------------|
| **Descrição**         | Profissional responsável pela operação diária do sistema de conformidade                |
| **Nível técnico**     | Intermediário em legislação; avançado em processos operacionais                          |
| **Frequência de uso** | Diária                                                                                  |
| **Principais ações**  | Preencher F.H.I, validar obrigações, registrar evidências, acompanhar planos de ação   |
| **Necessidades**      | Interface intuitiva, linguagem não jurídica, alertas proativos, filtros por área        |

### 2.3.2. Advogado / Consultor Jurídico

| Atributo              | Detalhe                                                                                |
|-----------------------|----------------------------------------------------------------------------------------|
| **Descrição**         | Profissional jurídico interno ou externo que valida interpretações normativas           |
| **Nível técnico**     | Avançado em legislação; intermediário em sistemas                                       |
| **Frequência de uso** | Semanal / sob demanda                                                                   |
| **Principais ações**  | Revisar obrigações, emitir pareceres, responder consultas via chat, validar riscos      |
| **Necessidades**      | Acesso ao texto integral da norma, histórico de alterações, canal de comunicação seguro |

### 2.3.3. Gestor de Meio Ambiente / SST

| Atributo              | Detalhe                                                                                |
|-----------------------|----------------------------------------------------------------------------------------|
| **Descrição**         | Gestor responsável pela conformidade ambiental e/ou de saúde e segurança do trabalho   |
| **Nível técnico**     | Avançado em normas técnicas; intermediário em legislação                                 |
| **Frequência de uso** | Diária a semanal                                                                        |
| **Principais ações**  | Monitorar licenças, acompanhar dashboards, gerenciar auditorias, gerar relatórios      |
| **Necessidades**      | Visão consolidada por unidade, alertas de vencimento de licenças, mapas de calor       |

### 2.3.4. Auditor Interno

| Atributo              | Detalhe                                                                                |
|-----------------------|----------------------------------------------------------------------------------------|
| **Descrição**         | Profissional que conduz auditorias internas de conformidade e sistemas de gestão        |
| **Nível técnico**     | Avançado em normas ISO e processos de auditoria                                         |
| **Frequência de uso** | Mensal / conforme cronograma de auditoria                                               |
| **Principais ações**  | Programar auditorias, registrar achados, gerar relatórios de NC, acompanhar follow-up  |
| **Necessidades**      | Checklists configuráveis, trilha de auditoria imutável, exportação de relatórios       |

### 2.3.5. Administrador do Sistema

| Atributo              | Detalhe                                                                                |
|-----------------------|----------------------------------------------------------------------------------------|
| **Descrição**         | Responsável técnico pelo tenant, configuração e gestão de acessos                       |
| **Nível técnico**     | Avançado em TI; intermediário em negócio                                                |
| **Frequência de uso** | Conforme demanda de configuração                                                        |
| **Principais ações**  | Criar/editar usuários, definir papéis RBAC, configurar integrações API, gerar logs     |
| **Necessidades**      | Painel administrativo seguro, logs de acesso, controle de permissões granular          |

## 2.4. Restrições Gerais

| ID    | Restrição                                                                                              |
|-------|--------------------------------------------------------------------------------------------------------|
| RG-01 | O sistema deve estar em total conformidade com a LGPD (Lei 13.709/2018), incluindo anonimização, consentimento e direito à portabilidade de dados |
| RG-02 | Deve suportar legislações das três esferas: federal, estadual (27 UFs) e municipal (5.570+ municípios) |
| RG-03 | A base de legislações deve ser atualizada diariamente, com rastreabilidade da data/hora da atualização |
| RG-04 | O idioma da interface e toda a documentação devem ser em português do Brasil (pt-BR)                   |
| RG-05 | Suporte à terminologia jurídica nacional, incluindo referências a Leis Complementares, Decretos, Portarias, Resoluções, Instruções Normativas e NRs |
| RG-06 | O sistema deve suportar operação multi-tenant com isolamento de dados entre organizações                |
| RG-07 | Prazos regulatórios brasileiros (condicionantes de licenças, renovações, obrigações periódicas) devem ser tratados com precisão de calendário considerando dias úteis e feriados nacionais/estaduais |

---

# 3. Análise Competitiva e Consolidação de Funcionalidades

## 3.1. Panorama do Mercado

O mercado brasileiro de software de requisito legal é atendido por quatro soluções principais, cada uma com fortalezas e posicionamentos distintos. A estratégia do **LegisConform** é extrair o melhor de cada concorrente, eliminando as lacunas individuais e entregando uma plataforma unificada de classe superior.

## 3.2. Tabela Comparativa de Funcionalidades

| Funcionalidade                                  | GreenLegis | Ius Natura (CAL®) | SOGI (Verde Ghaia) | Lema Ambiental | **LegisConform** |
|-------------------------------------------------|:----------:|:-----------------:|:-------------------:|:--------------:|:----------------:|
| **Diagnóstico de aplicabilidade (F.H.I)**       | ◑          | ●                 | ◑                   | ◑              | **●**            |
| **Curadoria diária de legislação**              | ◑          | ●                 | ●                   | ●              | **●**            |
| **Tradução acessível de obrigações**            | ●          | ◑                 | ○                   | ◑              | **●**            |
| **Roteiro de implementação / Evidências**       | ●          | ◑                 | ○                   | ◑              | **●**            |
| **Dashboard executivo multiunidades**           | ●          | ◑                 | ●                   | ◑              | **●**            |
| **Ciclo PDCA completo**                         | ●          | ○                 | ◑                   | ○              | **●**            |
| **Classificação de riscos personalizável**      | ●          | ○                 | ●                   | ●              | **●**            |
| **Matriz de riscos ISO 31000**                  | ◑          | ○                 | ●                   | ◑              | **●**            |
| **Mapas de calor de risco**                     | ○          | ○                 | ◑                   | ●              | **●**            |
| **Consultoria jurídica integrada (chat)**       | ○          | ●                 | ○                   | ○              | **●**            |
| **TNC — Árvore de Porquês**                     | ○          | ○                 | ●                   | ○              | **●**            |
| **Gestão de auditorias internas**               | ○          | ○                 | ●                   | ◑              | **●**            |
| **Controle de licenças e condicionantes**       | ◑          | ○                 | ●                   | ●              | **●**            |
| **Gestão documental com vencimentos/alertas**   | ◑          | ◑                 | ◑                   | ●              | **●**            |
| **API RESTful para integrações**                | ●          | ○                 | ◑                   | ○              | **●**            |
| **Conformidade LGPD**                           | ◑          | ●                 | ●                   | ◑              | **●**            |
| **Arquitetura multi-tenant / microsserviços**   | ○          | ○                 | ◑                   | ○              | **●**            |
| **Certificação ISO 9001 do provedor**           | ◑          | ●                 | ●                   | ◑              | **●**            |
| **Painéis de bordo com indicadores por cores**  | ◑          | ◑                 | ●                   | ◑              | **●**            |
| **Relatórios mensais automatizados**            | ◑          | ◑                 | ◑                   | ●              | **●**            |

> **Legenda:** ● Funcionalidade completa | ◑ Funcionalidade parcial | ○ Ausente ou não identificada

## 3.3. Análise de Fortalezas por Concorrente e Justificativa de Incorporação

### 3.3.1. GreenLegis — Fortalezas Incorporadas

| Fortaleza                                        | Incorporação no LegisConform                                            | Justificativa                                                          |
|--------------------------------------------------|-------------------------------------------------------------------------|------------------------------------------------------------------------|
| Metodologia de requisitos certos com roteiro     | **Módulo 4.3** — Gestão de Obrigações e Evidências                       | Dor nº 1 do mercado: clientes não sabem *como* cumprir a norma, apenas que ela existe. O roteiro step-by-step reduz tempo de adequação em até 60% |
| Classificação de riscos personalizável           | **Módulo 4.5** — Gestão de Riscos e Oportunidades                       | Organizações de setores distintos (indústria, serviços, agro) necessitam de escalas de risco adaptadas à sua realidade |
| Dashboard executivo multiunidades                | **Módulo 4.6** — Dashboards e Relatórios Estratégicos                    | Grupos empresariais com múltiplas filiais necessitam de visão consolidada para tomada de decisão centralizada |
| API de dados para integração com BI              | **Módulo 4.8** — Integração e Suporte Consultivo                         | Empresas maduras exigem que dados de conformidade alimentem seus ecossistemas de BI corporativo |
| Linguagem acessível (não jurídica)               | **Transversal** — Princípio de design para toda a plataforma             | Menos de 15% dos operadores de conformidade são juristas; linguagem técnica é barreira crítica de adoção |
| Ciclo PDCA completo                              | **Módulo 4.4** — Workflow de Conformidade e Planos de Ação               | PDCA é requisito implícito de todas as normas ISO de sistemas de gestão (9001, 14001, 45001) |

### 3.3.2. Ius Natura (CAL®) — Fortalezas Incorporadas

| Fortaleza                                        | Incorporação no LegisConform                                            | Justificativa                                                          |
|--------------------------------------------------|-------------------------------------------------------------------------|------------------------------------------------------------------------|
| F.H.I — Formulário de Hipótese de Incidência     | **Módulo 4.1** — Inteligência e Seleção Regulatória                      | Diferencial competitivo mais valorizado: elimina listas genéricas de 800+ normas, entregando apenas as 50-120 realmente aplicáveis |
| Consultoria jurídica integrada via chat           | **Módulo 4.8** — Integração e Suporte Consultivo                         | Dúvidas de interpretação normativa param processos de conformidade; canal direto com especialista reduz tempo de resolução de dias para horas |
| Monitoramento contínuo de atualizações           | **Módulo 4.2** — Monitoramento e Atualização Contínua                    | No Brasil, são publicadas ~30 normas/dia; sem monitoramento automatizado, a empresa opera "no escuro" |
| Certificação ISO 9001 e conformidade LGPD        | **Requisitos não funcionais** — Segurança e Compliance                   | Certificação do provedor é diferencial em processos de procurement corporativo e licitações |

### 3.3.3. SOGI (Verde Ghaia) — Fortalezas Incorporadas

| Fortaleza                                        | Incorporação no LegisConform                                            | Justificativa                                                          |
|--------------------------------------------------|-------------------------------------------------------------------------|------------------------------------------------------------------------|
| Estrutura modular robusta (LIRA, TNC, GAIA etc.) | **Arquitetura modular** — Todos os módulos                               | Modularidade permite que clientes contratem conforme maturidade e orçamento, aumentando a base potencial de clientes |
| Painéis de bordo com indicadores por cores        | **Módulo 4.6** — Dashboards e Relatórios Estratégicos                    | Semáforo visual (verde/amarelo/vermelho) é o padrão mais compreensível para executivos não técnicos |
| Matriz de riscos (ISO 31000)                     | **Módulo 4.5** — Gestão de Riscos e Oportunidades                       | ISO 31000 é o framework de referência em gestão de riscos e é auditável por certificadores; adoção garante alinhamento normativo |
| TNC — Árvore de Porquês                          | **Módulo 4.4** — Workflow de Conformidade e Planos de Ação               | Análise de causa raiz evita recorrência de não conformidades; ferramenta já consagrada em programas de qualidade total |
| Módulos de Auditoria e Licenças dedicados        | **Módulo 4.7** — Auditoria e Licenças                                    | Gestão de licenças ambientais (LP, LI, LO), AVCB e outorgas é requisito legal crítico; perda de prazo gera multas e interdição |

### 3.3.4. Lema Ambiental — Fortalezas Incorporadas

| Fortaleza                                        | Incorporação no LegisConform                                            | Justificativa                                                          |
|--------------------------------------------------|-------------------------------------------------------------------------|------------------------------------------------------------------------|
| Curadoria diária com pesquisa inteligente        | **Módulo 4.2** — Monitoramento e Atualização Contínua                    | Qualidade da curadoria (filtro vs. ruído) é fator decisivo de fidelização; fontes não curadas geram fadiga de alertas |
| Seleção personalizada de legislações aplicáveis  | **Módulo 4.1** — Inteligência e Seleção Regulatória                      | Complementa o F.H.I com filtros por CNAE, licenças, processos e localização, refinando a precisão do diagnóstico |
| Gestão documental com controle de vencimentos    | **Módulo 4.3** — Gestão de Obrigações e Evidências                       | Vencimento de documentos (PPRA, PCMSO, laudos, certificados) é causa frequente de autuações em auditorias externas |
| Mapas de calor para gestão de riscos              | **Módulo 4.5** — Gestão de Riscos e Oportunidades                        | Visualização intuitiva de concentração de riscos por área/unidade permite alocação eficiente de recursos de mitigação |

---

# 4. Requisitos Funcionais (Priorizados com MoSCoW)

> **Convenção de identificação:** `RF-<Módulo>-<Sequência>` (ex.: `RF-4.1-001`)  
> **Priorização:** **Must** (imprescindível para MVP) | **Should** (alta relevância, 2ª release) | **Could** (desejável, 3ª release) | **Won't** (fora do escopo v1.x)

---

## 4.1. Módulo Inteligência e Seleção Regulatória — `Must`

> **Inspiração:** F.H.I do Ius Natura + Seleção de Legislações da Lema Ambiental

### Objetivo
Permitir a identificação precisa e personalizada das obrigações legais realmente aplicáveis à organização, substituindo listas genéricas por um diagnóstico contextualizado por atividade, processo, localização geográfica e perfil de risco.

### RF-4.1-001 — Preenchimento do Formulário de Diagnóstico Regulatório (FDR)

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.1-001                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Analista de Conformidade                                                                         |
| **Descrição**   | O sistema deve apresentar um questionário estruturado (FDR) que mapeie atividades, processos, CNAEs, localização (UF/município), tipo de licenças, perfil de emissões/resíduos e porte da organização |

**Pré-condições:**
- Usuário autenticado com papel "Analista de Conformidade" ou superior;
- Organização e unidade(s) operacional(is) previamente cadastradas no sistema.

**Fluxo Principal:**
1. O Analista acessa o módulo "Inteligência Regulatória" e seleciona a unidade operacional;
2. O sistema apresenta o FDR organizado em seções temáticas (Meio Ambiente, SST, Qualidade, Dados Pessoais, Trabalhista/Previdenciário);
3. O Analista responde às perguntas objetivas (sim/não, seleção múltipla, numérico);
4. O sistema aplica o motor de regras para cruzar as respostas com a base de legislações tagueadas;
5. O sistema gera a lista filtrada de **obrigações aplicáveis** (não apenas normas, mas obrigações granulares);
6. O Analista revisa a lista e confirma a seleção;
7. O sistema salva o perfil regulatório da unidade e registra a data/hora do diagnóstico.

**Fluxos Alternativos:**
- **FA-01:** O Analista pode salvar o FDR parcialmente preenchido e retomá-lo posteriormente (status "rascunho");
- **FA-02:** Se o perfil de uma unidade já existir, o sistema exibe as respostas anteriores para revisão, destacando possíveis mudanças na legislação desde o último diagnóstico;
- **FA-03:** O Analista pode solicitar suporte consultivo (Módulo 4.8) para esclarecer dúvidas sobre uma pergunta do FDR.

**Pós-condições:**
- Perfil regulatório da unidade atualizado na base de dados;
- Lista de obrigações aplicáveis disponível para os módulos subsequentes (4.2, 4.3, 4.4, 4.5);
- Log de auditoria registrado com identificação do usuário, timestamp e hash das respostas.

### RF-4.1-002 — Motor de Regras de Aplicabilidade

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.1-002                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Sistema (automatizado)                                                                            |
| **Descrição**   | O motor de regras deve cruzar as respostas do FDR com metadados de cada obrigação na base para determinar aplicabilidade, com suporte a regras compostas (AND/OR/NOT) e priorização por hierarquia normativa |

**Pré-condições:**
- FDR preenchido e confirmado;
- Base de legislações com obrigações tagueadas por critérios de incidência.

**Fluxo Principal:**
1. O sistema executa o motor de regras para cada obrigação na base;
2. Para cada obrigação, avalia os critérios de incidência (CNAE, UF, porte, tipo de atividade, tipo de resíduo etc.);
3. Classifica as obrigações como: **Aplicável**, **Potencialmente Aplicável** ou **Não Aplicável**;
4. Apresenta a lista ao Analista com score de confiança e justificativa da classificação;
5. Permite override manual pelo Analista com registro de justificativa.

**Pós-condições:**
- Lista de obrigações classificada e armazenada;
- Obrigações "Potencialmente Aplicáveis" sinalizadas para revisão periódica.

### RF-4.1-003 — Filtros Avançados e Pesquisa por Legislação

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.1-003                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Analista de Conformidade, Advogado/Consultor                                                     |
| **Descrição**   | Permitir pesquisa e filtragem avançada na base de legislações por: esfera (federal/estadual/municipal), tema (ambiental, SST, qualidade, trabalhista, LGPD, tributário-ambiental), tipo normativo (Lei, Decreto, Portaria, IN, Resolução, NR), status (vigente, revogada, alterada), período de publicação e palavras-chave com busca full-text |

**Pré-condições:**
- Usuário autenticado com qualquer papel que possua acesso ao módulo.

**Fluxo Principal:**
1. O usuário acessa a pesquisa de legislação;
2. Aplica filtros combinados (multi-critério);
3. O sistema executa busca full-text via Elasticsearch;
4. Resultados são exibidos com relevância, destacando trechos correspondentes;
5. O usuário pode visualizar o texto integral, histórico de alterações e obrigações derivadas;
6. Pode adicionar manualmente uma legislação ao perfil da unidade (com justificativa).

**Pós-condições:**
- Resultados de pesquisa exibidos; ações de adição registradas com trilha de auditoria.

---

## 4.2. Módulo Monitoramento e Atualização Contínua — `Must`

> **Inspiração:** Monitoramento do Ius Natura + Curadoria Diária da Lema Ambiental

### Objetivo
Garantir que a organização esteja sempre informada sobre alterações normativas que impactam suas obrigações, com coleta automática de múltiplas fontes oficiais, curadoria especializada e notificações proativas e contextualizadas.

### RF-4.2-001 — Coleta Automatizada de Atualizações Normativas

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.2-001                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Sistema (automatizado) / Equipe de Curadoria                                                     |
| **Descrição**   | O sistema deve coletar diariamente publicações de: DOU (seções 1, 2 e 3), Diários Oficiais de todos os 27 estados e DF, Diários Oficiais dos municípios onde a organização opera, e portais de agências reguladoras (IBAMA, ANVISA, ANP, ANA, ANEEL, CONAMA, CETESB etc.) |

**Pré-condições:**
- Conectores de coleta (web scrapers, APIs oficiais quando disponíveis) configurados e operacionais;
- Perfil regulatório da organização definido (Módulo 4.1).

**Fluxo Principal:**
1. Diariamente (entre 00h e 06h), os coletores varrem as fontes configuradas;
2. Publicações novas são capturadas, normalizadas e classificadas automaticamente (NLP para extração de metadados: tipo normativo, esfera, tema, palavras-chave);
3. O motor de regras (RF-4.1-002) avalia a relevância de cada publicação para cada tenant/unidade;
4. Publicações relevantes são enfileiradas para curadoria humana (equipe jurídica do provedor);
5. Após curadoria, as atualizações são publicadas na base com status "Nova Publicação", "Alteração", "Revogação" ou "Informativa";
6. O sistema registra a data/hora da coleta e da publicação na base.

**Fluxos Alternativos:**
- **FA-01:** Se uma fonte estiver indisponível, o sistema registra o erro, tenta novamente em intervalos de 1h (até 3 tentativas) e notifica a equipe de operações;
- **FA-02:** Publicações classificadas como "alta criticidade" (ex.: revogação de norma aplicável) disparam notificação imediata (push + e-mail) sem aguardar curadoria.

**Pós-condições:**
- Base de legislações atualizada com timestamp de coleta;
- Notificações enfileiradas para os módulos de notificação.

### RF-4.2-002 — Notificações Proativas e Contextualizadas

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.2-002                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Analista de Conformidade, Gestor de Meio Ambiente/SST                                            |
| **Descrição**   | O sistema deve notificar proativamente os usuários relevantes sobre mudanças normativas que impactam suas unidades, com resumo contextualizado, indicando: o que mudou, qual o impacto e qual ação é sugerida |

**Pré-condições:**
- Atualização normativa processada e curada;
- Perfil de notificação do usuário configurado (frequência, canais, áreas de interesse).

**Fluxo Principal:**
1. O sistema identifica os usuários cujas unidades são impactadas pela atualização;
2. Gera notificação com: título, resumo em linguagem acessível, link para o texto integral, indicação de impacto (Alto/Médio/Baixo), e ações sugeridas;
3. Entrega via canais configurados: in-app (badge + centro de notificações), e-mail, push (PWA), webhook (Teams/Slack);
4. O usuário visualiza a notificação e pode: marcar como "ciente", "criar plano de ação" ou "encaminhar para consultor jurídico";
5. O sistema registra a leitura/ação do usuário para métricas de engajamento.

**Fluxos Alternativos:**
- **FA-01:** Se o usuário não interagir em 48h com notificação de alta criticidade, o sistema escala a notificação para o gestor imediato;
- **FA-02:** Notificações de baixa criticidade são consolidadas em um resumo semanal (digest).

**Pós-condições:**
- Notificação entregue e rastreada;
- Métricas de tempo de resposta registradas para relatórios de engajamento.

### RF-4.2-003 — Histórico de Evolução Normativa

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.2-003                                                                                       |
| **Prioridade**  | Should                                                                                           |
| **Ator**        | Advogado/Consultor, Analista de Conformidade                                                     |
| **Descrição**   | O sistema deve manter o histórico completo de cada norma: publicação original, todas as alterações, republicações e eventual revogação, com visualização em timeline e comparativo de versões (diff) |

---

## 4.3. Módulo Gestão de Obrigações e Evidências — `Must`

> **Inspiração:** Roteiro de implementação da GreenLegis + Gestão documental da Lema Ambiental

### Objetivo
Transformar obrigações legais abstratas em roteiros de ação concretos, com tradução acessível, evidências recomendadas e controle de prazos, eliminando a barreira entre "saber que existe a obrigação" e "saber como cumpri-la".

### RF-4.3-001 — Ficha de Obrigação com Tradução Acessível

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.3-001                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Analista de Conformidade                                                                         |
| **Descrição**   | Cada obrigação aplicável deve possuir uma ficha estruturada contendo: texto legal original, tradução em linguagem acessível ("o que esta obrigação quer dizer na prática"), lista de evidências recomendadas, roteiro de implementação passo a passo, prazo/periodicidade de atendimento, e links para registros de evidência e planos de ação associados |

**Pré-condições:**
- Obrigação classificada como "Aplicável" pelo módulo 4.1;
- Ficha de obrigação preenchida pela equipe de curadoria do provedor.

**Fluxo Principal:**
1. O Analista acessa a lista de obrigações aplicáveis da unidade;
2. Seleciona uma obrigação para visualizar a ficha detalhada;
3. A ficha exibe: texto legal, tradução acessível, classificação de risco, evidências recomendadas (checklist), roteiro de implementação (steps com status), prazo/periodicidade e status de conformidade;
4. O Analista pode registrar o status de cada evidência: "Conforme", "Não Conforme", "Parcial", "Não Avaliado";
5. Pode fazer upload de documentos como evidência (PDF, imagem, planilha);
6. Pode criar um plano de ação diretamente a partir da obrigação (integração com Módulo 4.4).

**Protótipo Textual da Ficha de Obrigação:**

```
┌────────────────────────────────────────────────────────────────┐
│ FICHA DE OBRIGAÇÃO                                    RF-4.3  │
├────────────────────────────────────────────────────────────────┤
│ 📋 Norma: Resolução CONAMA nº 430/2011 — Art. 16             │
│ 🏷️ Tema: Meio Ambiente > Efluentes                           │
│ 📍 Esfera: Federal             │ ⚠️ Risco: ALTO             │
│ 📅 Periodicidade: Contínua     │ 🔄 Status: NÃO CONFORME    │
├────────────────────────────────────────────────────────────────┤
│ 📝 TEXTO LEGAL (original):                                    │
│ "Os efluentes de qualquer fonte poluidora somente poderão     │
│  ser lançados diretamente nos corpos receptores após o        │
│  devido tratamento e desde que obedeçam às condições,         │
│  padrões e exigências dispostos nesta Resolução..."           │
├────────────────────────────────────────────────────────────────┤
│ 💡 O QUE ISSO SIGNIFICA NA PRÁTICA:                           │
│ Sua empresa precisa tratar todos os líquidos residuais        │
│ (esgoto, efluentes industriais) ANTES de descartá-los em      │
│ rios, lagos ou redes de coleta. Os parâmetros de qualidade    │
│ do efluente tratado devem estar dentro dos limites desta      │
│ Resolução.                                                    │
├────────────────────────────────────────────────────────────────┤
│ ✅ EVIDÊNCIAS RECOMENDADAS:                                    │
│ ☑ Laudo de análise de efluentes (laboratório acreditado)      │
│ ☐ Licença de operação da estação de tratamento (ETE)          │
│ ☐ Programa de automonitoramento de efluentes                  │
│ ☑ Registro de manutenção preventiva da ETE                    │
├────────────────────────────────────────────────────────────────┤
│ 🗺️ ROTEIRO DE IMPLEMENTAÇÃO:                                  │
│ 1. [✓] Identificar todos os pontos de geração de efluentes    │
│ 2. [✓] Contratar laboratório acreditado para análises         │
│ 3. [ ] Realizar análise completa dos parâmetros (Tab. I e II) │
│ 4. [ ] Comparar resultados com limites da Resolução           │
│ 5. [ ] Caso NC: elaborar projeto de adequação da ETE          │
│ 6. [ ] Implementar melhorias e revalidar análises             │
├────────────────────────────────────────────────────────────────┤
│ [📎 Upload Evidência] [📋 Criar Plano de Ação] [💬 Consultar]│
└────────────────────────────────────────────────────────────────┘
```

**Pós-condições:**
- Status de conformidade da obrigação atualizado;
- Evidências vinculadas e armazenadas com controle de versão;
- Plano de ação criado no Módulo 4.4, se aplicável.

### RF-4.3-002 — Controle de Prazos e Alertas de Vencimento

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.3-002                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Sistema (automatizado), Analista de Conformidade                                                 |
| **Descrição**   | O sistema deve calcular automaticamente os prazos de atendimento das obrigações periódicas (ex.: relatórios anuais, renovações de licenças, laudos semestrais) e gerar alertas programados (30, 15, 7 e 1 dia antes do vencimento) nos canais configurados pelo usuário |

**Pré-condições:**
- Obrigação com periodicidade e/ou data de vencimento definida;
- Configuração de alertas do usuário ativa.

**Fluxo Principal:**
1. O sistema calcula a próxima data de atendimento com base na periodicidade e no calendário (dias úteis, feriados);
2. Agenda alertas nos marcos: D-30, D-15, D-7, D-1;
3. Nos intervalos programados, dispara notificação ao responsável;
4. Se a obrigação não for marcada como atendida na data-limite, o status muda automaticamente para "Vencida" e uma notificação é escalada ao gestor;
5. Após registro de atendimento, o sistema calcula automaticamente a próxima ocorrência.

**Pós-condições:**
- Alertas disparados conforme programação;
- Status atualizado para "Vencida" se não atendida;
- Dashboard de vencimentos (Módulo 4.6) atualizado em tempo real.

### RF-4.3-003 — Repositório de Evidências com Controle de Versão

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.3-003                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Analista de Conformidade, Auditor Interno                                                        |
| **Descrição**   | O sistema deve oferecer repositório centralizado de evidências vinculadas a obrigações, com upload de múltiplos formatos (PDF, DOCX, XLSX, JPG, PNG, MP4), controle de versão automático, rastreabilidade de upload (quem, quando), e proteção contra deleção acidental (lixeira com retenção de 90 dias) |

---

## 4.4. Módulo Workflow de Conformidade e Planos de Ação — `Must`

> **Inspiração:** PDCA da GreenLegis + Módulo TNC do SOGI (Verde Ghaia)

### Objetivo
Operacionalizar o ciclo de melhoria contínua, permitindo a criação, atribuição e acompanhamento de ações corretivas e preventivas com rastreabilidade total, análise de causa raiz e integração com o ciclo PDCA.

### RF-4.4-001 — Criação e Gestão de Planos de Ação (PDCA)

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.4-001                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Analista de Conformidade, Gestor de Meio Ambiente/SST                                            |
| **Descrição**   | O sistema deve permitir a criação de planos de ação vinculados a obrigações, não conformidades ou riscos, estruturados no ciclo PDCA (Plan-Do-Check-Act), com campos para: descrição do problema, análise de causa raiz, ações planejadas, responsáveis, prazos, recursos necessários, indicadores de eficácia e status de execução |

**Pré-condições:**
- Identificação de uma não conformidade, obrigação vencida ou risco priorizado.

**Fluxo Principal:**
1. O usuário identifica a necessidade de ação (via Módulo 4.3, 4.5 ou 4.7);
2. Seleciona "Criar Plano de Ação";
3. Preenche os campos da fase **Plan**: descrição do problema, vinculação (obrigação/risco/NC), análise de causa raiz (opcionalmente via Árvore de Porquês — RF-4.4-002), ações propostas com responsáveis e prazos;
4. O plano é salvo e os responsáveis são notificados;
5. Na fase **Do**: os responsáveis registram a execução das ações e anexam evidências;
6. Na fase **Check**: o criador verifica a eficácia das ações com base em indicadores definidos;
7. Na fase **Act**: se eficaz, o plano é encerrado; se não, novas ações são propostas (novo ciclo PDCA);
8. Todas as transições de fase são registradas na trilha de auditoria.

**Fluxos Alternativos:**
- **FA-01:** Planos podem ser criados em lote para múltiplas obrigações não conformes;
- **FA-02:** Templates de plano de ação pré-configurados por tipo de não conformidade.

**Pós-condições:**
- Plano de ação criado com trilha de auditoria completa;
- Notificações disparadas aos responsáveis;
- Status de conformidade da obrigação vinculada atualizado conforme progresso do plano.

### RF-4.4-002 — Análise de Causa Raiz (Árvore de Porquês / 5 Porquês)

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.4-002                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Analista de Conformidade, Auditor Interno                                                        |
| **Descrição**   | O sistema deve oferecer ferramenta visual interativa para construção da Árvore de Porquês (Why Tree), permitindo até 5 níveis hierárquicos de causa, com possibilidade de ramificação e vinculação de cada causa raiz a uma ação corretiva específica no plano de ação |

**Protótipo Textual — Árvore de Porquês:**

```
┌──────────────────────────────────────────────────────────────┐
│ 🌳 ÁRVORE DE PORQUÊS — NC #2024-087                         │
│ Problema: Efluente acima do padrão CONAMA 430                │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ❓ Por que o efluente ultrapassou o limite?                  │
│  └─ ETE operando abaixo da capacidade nominal                │
│     ❓ Por que a ETE opera abaixo da capacidade?              │
│     └─ Bomba dosadora de coagulante com vazão irregular      │
│        ❓ Por que a bomba está com vazão irregular?            │
│        └─ Manutenção preventiva atrasada (3 meses)           │
│           ❓ Por que a manutenção está atrasada?               │
│           └─ Falta de peça de reposição no estoque           │
│              ❓ Por que falta peça no estoque?                 │
│              └─ 🎯 CAUSA RAIZ: Fornecedor não entregou       │
│                 Ação: Qualificar fornecedor alternativo       │
│                 Responsável: João Silva                       │
│                 Prazo: 15/03/2026                             │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│  [+ Adicionar Nível] [💾 Salvar] [📋 Vincular ao Plano]     │
└──────────────────────────────────────────────────────────────┘
```

### RF-4.4-003 — Trilha de Auditoria de Planos de Ação

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.4-003                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Auditor Interno, Administrador do Sistema                                                        |
| **Descrição**   | Todas as ações realizadas em planos de ação devem ser registradas em trilha de auditoria imutável (append-only log), incluindo: criação, edição, mudança de status, atribuição de responsável, conclusão, reabertura e exclusão, com identificação de usuário, timestamp e IP/dispositivo |

---

## 4.5. Módulo Gestão de Riscos e Oportunidades — `Should`

> **Inspiração:** Módulos de risco do SOGI (ISO 31000) + Mapas de calor da Lema Ambiental

### Objetivo
Oferecer instrumentação completa para identificação, avaliação, priorização e tratamento de riscos regulatórios e operacionais, alinhada à ISO 31000, com visualizações intuitivas que suportem decisões estratégicas.

### RF-4.5-001 — Matriz de Riscos Personalizável

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.5-001                                                                                       |
| **Prioridade**  | Should                                                                                           |
| **Ator**        | Gestor de Meio Ambiente/SST, Analista de Conformidade                                            |
| **Descrição**   | O sistema deve oferecer matriz de riscos configurável com eixos de Probabilidade × Impacto, onde o Administrador pode definir: número de níveis por eixo (3×3, 4×4, 5×5), rótulos personalizados, pesos e cores de criticidade. A avaliação deve considerar dimensões múltiplas de impacto: financeiro, reputacional, legal, ambiental e humano |

**Pré-condições:**
- Matriz de riscos configurada pelo Administrador;
- Obrigações ou processos avaliados quanto a risco.

**Fluxo Principal:**
1. O usuário acessa o módulo de Gestão de Riscos e seleciona a unidade/processo;
2. O sistema exibe os riscos identificados posicionados na matriz (probabilidade × impacto);
3. O usuário pode adicionar novo risco, vinculando-o a obrigação, processo ou atividade;
4. Preenche campos: descrição, causa potencial, consequência, probabilidade, impacto nas 5 dimensões;
5. O sistema calcula o score de criticidade ponderado e posiciona o risco na matriz;
6. Riscos com criticidade "Alta" ou "Crítica" são sinalizados para criação de plano de mitigação;
7. Priorização automática da lista de riscos por score decrescente.

**Pós-condições:**
- Risco registrado e classificado;
- Dashboard de riscos (Módulo 4.6) atualizado;
- Notificação ao gestor se risco for classificado como "Crítico".

### RF-4.5-002 — Mapas de Calor (Heatmap) de Riscos

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.5-002                                                                                       |
| **Prioridade**  | Should                                                                                           |
| **Ator**        | Gestor de Meio Ambiente/SST, Direção Executiva                                                   |
| **Descrição**   | O sistema deve gerar mapas de calor interativos que visualizem a concentração de riscos por: área/departamento, unidade operacional, tema regulatório e processo, com drill-down para os riscos individuais |

**Protótipo Textual — Mapa de Calor:**

```
┌───────────────────────────────────────────────────────────────┐
│ 🗺️ MAPA DE CALOR DE RISCOS — Visão por Unidade               │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  Unidade SP-01 (Fábrica Guarulhos)                            │
│  ┌──────────┬──────────┬──────────┬──────────┐                │
│  │ Ambiental│   SST    │Qualidade │Trabalhist│                │
│  │  🟥 12   │  🟧 7    │  🟩 2    │  🟨 4    │                │
│  └──────────┴──────────┴──────────┴──────────┘                │
│                                                               │
│  Unidade RJ-01 (Escritório Central)                           │
│  ┌──────────┬──────────┬──────────┬──────────┐                │
│  │ Ambiental│   SST    │Qualidade │Trabalhist│                │
│  │  🟩 1    │  🟩 2    │  🟩 1    │  🟧 5    │                │
│  └──────────┴──────────┴──────────┴──────────┘                │
│                                                               │
│  Unidade MG-01 (Mineração - Itabirito)                        │
│  ┌──────────┬──────────┬──────────┬──────────┐                │
│  │ Ambiental│   SST    │Qualidade │Trabalhist│                │
│  │  🟥 18   │  🟥 14   │  🟨 5    │  🟧 6    │                │
│  └──────────┴──────────┴──────────┴──────────┘                │
│                                                               │
│ Legenda: 🟩 Baixo (0-3) 🟨 Médio (4-6) 🟧 Alto (7-10)      │
│          🟥 Crítico (11+)                                     │
│                                                               │
│ 💡 Clique em qualquer célula para drill-down nos riscos       │
└───────────────────────────────────────────────────────────────┘
```

### RF-4.5-003 — Monitoramento de Planos de Mitigação

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.5-003                                                                                       |
| **Prioridade**  | Should                                                                                           |
| **Ator**        | Gestor de Meio Ambiente/SST                                                                      |
| **Descrição**   | Para cada risco com plano de mitigação, o sistema deve acompanhar o progresso das ações, recalcular o risco residual após implementação das medidas e manter histórico de evolução do score de risco ao longo do tempo (trend analysis) |

---

## 4.6. Módulo Dashboards e Relatórios Estratégicos — `Must`

> **Inspiração:** Dashboards executivos da GreenLegis + Painéis de bordo do SOGI (LIRA) + Relatórios mensais da Lema

### Objetivo
Fornecer visão em tempo real e sob demanda da postura de conformidade da organização, com indicadores visuais intuitivos, segmentação por múltiplas dimensões e capacidade de exportação para apoio à tomada de decisão executiva.

### RF-4.6-001 — Dashboard Principal de Conformidade

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.6-001                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Todos os perfis                                                                                  |
| **Descrição**   | O dashboard principal deve exibir: índice geral de conformidade (percentual e semáforo), distribuição de obrigações por status (conforme, não conforme, parcial, não avaliada), obrigações com prazo vencido ou próximo do vencimento (top 10), planos de ação em aberto por status PDCA, indicadores de risco por criticidade, e atalhos rápidos para ações prioritárias |

**Protótipo Textual — Dashboard Principal:**

```
┌────────────────────────────────────────────────────────────────────┐
│ 📊 DASHBOARD DE CONFORMIDADE — LegisConform        🔔 3 alertas  │
│ Organização: Indústria ABC Ltda.    Período: Abril/2026           │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌─────────────────┐  ┌──────────────────────────────────────┐     │
│  │   CONFORMIDADE   │  │  OBRIGAÇÕES POR STATUS               │     │
│  │    GERAL         │  │  ████████████████████ 78% Conforme   │     │
│  │                  │  │  ████░░░░░░░░░░░░░░░ 12% Parcial    │     │
│  │    🟡 78%        │  │  ███░░░░░░░░░░░░░░░░  7% Não Conf.  │     │
│  │                  │  │  ██░░░░░░░░░░░░░░░░░  3% Não Aval.  │     │
│  └─────────────────┘  └──────────────────────────────────────┘     │
│                                                                    │
│  ┌──────────────────────────┐  ┌──────────────────────────────┐    │
│  │ ⏰ PRÓXIMOS VENCIMENTOS   │  │ 📋 PLANOS DE AÇÃO            │    │
│  │ 🔴 PPRA — vence em 2 dias│  │ 🔵 Plan:  5   │ 🟡 Do:  8   │    │
│  │ 🟡 LTCAT — vence em 12d  │  │ 🟠 Check: 3   │ 🟢 Act: 2   │    │
│  │ 🟡 Análise efluente — 18d│  │ ❌ Atrasados: 4              │    │
│  │ 🟢 AVCB renov. — 45 dias │  │                              │    │
│  │    [Ver todos →]          │  │    [Ver todos →]              │    │
│  └──────────────────────────┘  └──────────────────────────────┘    │
│                                                                    │
│  ┌──────────────────────────────────────────────────────────┐      │
│  │ 🏢 CONFORMIDADE POR UNIDADE                              │      │
│  │ SP-01 (Guarulhos)  ████████████████████ 85% 🟢           │      │
│  │ RJ-01 (Centro)     ████████████████░░░░ 72% 🟡           │      │
│  │ MG-01 (Itabirito)  ██████████████░░░░░░ 64% 🟠           │      │
│  │ RS-01 (Canoas)     ████████████░░░░░░░░ 55% 🔴           │      │
│  └──────────────────────────────────────────────────────────┘      │
│                                                                    │
│  [📥 Exportar PDF] [📊 Exportar Excel] [🔗 Compartilhar]          │
└────────────────────────────────────────────────────────────────────┘
```

### RF-4.6-002 — Relatórios Configuráveis e Exportação

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.6-002                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Gestor de Meio Ambiente/SST, Direção Executiva                                                   |
| **Descrição**   | O sistema deve oferecer relatórios pré-configurados (mensal de conformidade, de auditoria, de riscos, de vencimentos) e permitir relatórios customizados com seleção de métricas, filtros e agrupamentos. Exportação em PDF, Excel (.xlsx), CSV e via API (JSON) |

**Pré-condições:**
- Usuário com permissão de acesso a relatórios.

**Fluxo Principal:**
1. O usuário acessa o módulo de Relatórios e seleciona o tipo;
2. Define filtros: período, unidade, tema, status;
3. O sistema renderiza o relatório em tela com gráficos e tabelas;
4. O usuário pode salvar o filtro como template para recorrência;
5. Agenda geração automática (diário, semanal, mensal) com distribuição por e-mail;
6. Exporta no formato desejado.

**Pós-condições:**
- Relatório gerado e/ou exportado;
- Se agendado, a automação é registrada no cron do sistema.

### RF-4.6-003 — Indicadores por Cores (Semáforo) e Drill-Down

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.6-003                                                                                       |
| **Prioridade**  | Must                                                                                             |
| **Ator**        | Todos os perfis                                                                                  |
| **Descrição**   | Todos os indicadores nos dashboards devem usar sistema de cores semáforo (verde/amarelo/laranja/vermelho) com thresholds configuráveis pelo Administrador. Cada indicador deve permitir drill-down até o nível de obrigação/risco individual |

---

## 4.7. Módulo Auditoria e Licenças — `Should`

> **Inspiração:** Módulos de Auditoria e Licenças do SOGI (Verde Ghaia)

### Objetivo
Permitir o planejamento, execução e acompanhamento de auditorias internas de conformidade, bem como o controle centralizado de todas as licenças e autorizações operacionais, com alertas de renovação e gestão de condicionantes.

### RF-4.7-001 — Programação e Execução de Auditorias Internas

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.7-001                                                                                       |
| **Prioridade**  | Should                                                                                           |
| **Ator**        | Auditor Interno                                                                                  |
| **Descrição**   | O sistema deve permitir criar cronograma anual de auditorias, definir escopo por unidade/processo/tema, atribuir equipe auditora, gerar checklists a partir das obrigações aplicáveis do Módulo 4.1, registrar achados (conformidade, não conformidade, oportunidade de melhoria, observação), e gerar relatório de auditoria automatizado |

**Pré-condições:**
- Cronograma de auditoria aprovado;
- Obrigações aplicáveis mapeadas no Módulo 4.1;
- Equipe auditora com papéis designados.

**Fluxo Principal:**
1. O Auditor acessa o módulo e cria/seleciona uma auditoria programada;
2. Define escopo: unidade(s), processo(s), tema(s) e período;
3. O sistema gera checklist baseado nas obrigações aplicáveis ao escopo;
4. Durante a execução (campo ou desktop), o Auditor registra achados para cada item;
5. Para não conformidades, o sistema solicita: descrição, evidência objetiva, classificação (maior/menor) e vinculação com obrigação;
6. Ao finalizar, o sistema gera relatório de auditoria com métricas, achados e recomendações;
7. NCs identificadas são automaticamente encaminhadas ao Módulo 4.4 para criação de plano de ação.

**Fluxos Alternativos:**
- **FA-01:** O Auditor pode adicionar itens customizados ao checklist gerado automaticamente;
- **FA-02:** A auditoria pode ser realizada offline (PWA) com sincronização posterior.

**Pós-condições:**
- Relatório de auditoria gerado e armazenado;
- NCs comunicadas aos responsáveis com prazo para plano de ação;
- Métricas de auditoria alimentam o dashboard (Módulo 4.6).

### RF-4.7-002 — Gestão de Licenças e Condicionantes

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.7-002                                                                                       |
| **Prioridade**  | Should                                                                                           |
| **Ator**        | Gestor de Meio Ambiente/SST                                                                      |
| **Descrição**   | O sistema deve manter cadastro completo de todas as licenças operacionais (LP, LI, LO, AVCB, outorgas de água, autorizações de supressão, licenças de transporte de resíduos etc.), com: dados do documento, órgão emissor, data de emissão/validade, condicionantes com prazos individuais, status (vigente, vencida, em renovação), e digitalização do documento |

**Pré-condições:**
- Cadastro da unidade operacional realizado.

**Fluxo Principal:**
1. O Gestor acessa o módulo de Licenças e registra uma nova licença ou edita existente;
2. Preenche os campos: tipo, número, órgão emissor, data emissão, validade, setor responsável;
3. Cadastra as condicionantes da licença, cada uma com: descrição, prazo, periodicidade, responsável e status;
4. O sistema agenda alertas de vencimento para a licença e para cada condicionante (D-90, D-60, D-30, D-15, D-7, D-1);
5. O sistema exibe no dashboard a timeline de vencimentos de todas as licenças;
6. Alertas são disparados nos marcos programados.

**Pós-condições:**
- Licença cadastrada com alertas agendados;
- Condicionantes rastreáveis individualmente;
- Dashboard de licenças atualizado.

### RF-4.7-003 — Protocolo de Não Conformidade de Auditoria

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.7-003                                                                                       |
| **Prioridade**  | Should                                                                                           |
| **Ator**        | Auditor Interno, Analista de Conformidade                                                        |
| **Descrição**   | Para cada NC identificada em auditoria, o sistema deve gerar um protocolo formal contendo: identificação numérica sequencial, classificação (maior/menor/observação), descrição, evidência objetiva, requisito violado, área/processo afetado, responsável pela resposta, prazo para análise de causa e plano de ação, e status de acompanhamento. O protocolo deve integrar-se ao Módulo 4.4 para criação automática do plano de ação |

---

## 4.8. Módulo Integração e Suporte Consultivo — `Could`

> **Inspiração:** Consultoria integrada do Ius Natura + API da GreenLegis

### Objetivo
Prover canal direto de comunicação com consultores jurídicos especializados e oferecer APIs robustas para integração com ecossistemas corporativos (ERPs, BI, RH), garantindo conformidade com LGPD em todas as trocas de dados.

### RF-4.8-001 — Canal de Consultoria Jurídica Integrada

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.8-001                                                                                       |
| **Prioridade**  | Could                                                                                            |
| **Ator**        | Analista de Conformidade, Gestor de Meio Ambiente/SST                                            |
| **Descrição**   | O sistema deve oferecer canal de chat integrado para comunicação direta com consultores jurídicos especializados (equipe do provedor ou rede de parceiros), com SLA de resposta, vinculação da consulta à obrigação/norma em questão, possibilidade de anexar documentos, e histórico de consultas pesquisável |

**Pré-condições:**
- Usuário autenticado com créditos de consultoria ativos (conforme plano contratado);
- Consultor disponível conforme SLA contratado.

**Fluxo Principal:**
1. O usuário, ao visualizar uma obrigação ou norma, clica em "Consultar Especialista";
2. O sistema abre uma janela de chat com contexto pré-preenchido (norma, obrigação, unidade);
3. O usuário descreve a dúvida e anexa documentos se necessário;
4. A consulta é encaminhada ao pool de consultores especializados no tema;
5. O consultor responde dentro do SLA contratado (ex.: 4h, 24h, 48h);
6. A conversa fica vinculada à obrigação/norma para referência futura;
7. O usuário pode avaliar a qualidade da resposta (NPS).

**Fluxos Alternativos:**
- **FA-01:** Se nenhum consultor estiver disponível, a solicitação é enfileirada com notificação de prazo estimado;
- **FA-02:** Para consultas complexas, o consultor pode solicitar uma videoconferência agendada.

**Pós-condições:**
- Consulta respondida e arquivada;
- Crédito de consultoria debitado;
- Feedback de qualidade registrado.

### RF-4.8-002 — API RESTful para Integrações

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.8-002                                                                                       |
| **Prioridade**  | Could                                                                                            |
| **Ator**        | Administrador do Sistema, Equipe de TI do cliente                                                |
| **Descrição**   | O sistema deve oferecer APIs RESTful documentadas (OpenAPI 3.0 / Swagger) para: leitura de obrigações aplicáveis, status de conformidade por unidade, exportação de planos de ação, webhook para eventos (nova atualização, vencimento, NC), e importação de dados organizacionais (unidades, processos, colaboradores) |

**Pré-condições:**
- Chave de API gerada pelo Administrador;
- Escopo de acesso da API definido via RBAC.

**Fluxo Principal:**
1. O Administrador acessa Configurações > Integrações > API;
2. Gera um par de credenciais (client_id + client_secret) com escopo definido;
3. A equipe de TI do cliente utiliza a documentação Swagger para integrar;
4. Requisições são autenticadas via OAuth 2.0 (client credentials flow);
5. Rate limiting aplicado: 100 req/min (plano Standard), 500 req/min (plano Enterprise);
6. Logs de acesso à API registrados para auditoria;
7. Todas as respostas incluem apenas dados aos quais o escopo concede acesso (LGPD by design).

**Pós-condições:**
- API operacional e acessível ao cliente;
- Logs de uso registrados;
- Dashboards de uso da API disponíveis ao Administrador.

### RF-4.8-003 — Webhooks e Eventos de Integração

| Campo           | Detalhe                                                                                          |
|-----------------|--------------------------------------------------------------------------------------------------|
| **ID**          | RF-4.8-003                                                                                       |
| **Prioridade**  | Could                                                                                            |
| **Ator**        | Administrador do Sistema                                                                         |
| **Descrição**   | O sistema deve emitir webhooks (HTTP POST) para sistemas externos quando ocorrerem eventos relevantes: nova legislação aplicável, obrigação vencida, NC criada em auditoria, plano de ação atrasado, licença próxima do vencimento. O payload deve ser configurável e a entrega retried em caso de falha (3 tentativas com backoff exponencial) |

---

# 5. Requisitos Não Funcionais

## 5.1. Usabilidade

| ID      | Requisito                                                                                              | Métrica / Critério de Aceitação                             |
|---------|--------------------------------------------------------------------------------------------------------|--------------------------------------------------------------|
| RNF-01  | A interface deve ser responsiva (desktop, tablet, mobile)                                              | Fullscreen ≥1920px, tablet ≥768px, mobile ≥375px sem quebra  |
| RNF-02  | Toda terminologia jurídica deve ter tooltips com explicação em linguagem acessível                      | 100% das referências a dispositivos legais com tooltip ativo |
| RNF-03  | O sistema deve seguir diretrizes WCAG 2.1 nível AA                                                    | Validação via Lighthouse ≥ 90 em acessibilidade              |
| RNF-04  | Tempo médio para um novo usuário completar o FDR sem treinamento                                       | ≤ 45 minutos                                                 |
| RNF-05  | Toda ação destrutiva deve exigir confirmação explícita do usuário                                      | Modal de confirmação com digitação de confirmação para exclusão de dados |
| RNF-06  | O sistema deve suportar modo escuro (dark mode) como preferência do usuário                            | Toggle persistente por sessão/preferência                    |

## 5.2. Desempenho

| ID      | Requisito                                                                                              | Métrica / Critério de Aceitação                             |
|---------|--------------------------------------------------------------------------------------------------------|--------------------------------------------------------------|
| RNF-07  | Tempo de resposta para consultas simples (filtro, listagem)                                            | ≤ 500ms (p95)                                                |
| RNF-08  | Tempo de resposta para consultas complexas (full-text search, relatórios com aggregation)              | ≤ 2 segundos (p95)                                           |
| RNF-09  | Suporte a processamento assíncrono para operações de longa duração                                     | Geração de relatórios complexos, importações em lote e atualização da base legal via job queue (ex.: RabbitMQ/SQS) |
| RNF-10  | Suporte a pelo menos 500 usuários simultâneos por tenant                                               | Sem degradação perceptível (tempo de resposta ≤ 1.5× p95)   |
| RNF-11  | Indexação full-text de nova legislação após curadoria                                                  | ≤ 30 segundos para disponibilidade na busca                  |
| RNF-12  | Tempo de carregamento inicial do dashboard principal                                                   | ≤ 3 segundos (incluindo renderização de gráficos)             |

## 5.3. Segurança

| ID      | Requisito                                                                                              | Métrica / Critério de Aceitação                             |
|---------|--------------------------------------------------------------------------------------------------------|--------------------------------------------------------------|
| RNF-13  | Criptografia de dados em repouso                                                                       | AES-256 para banco de dados e object storage                 |
| RNF-14  | Criptografia de dados em trânsito                                                                      | TLS 1.3 para todas as comunicações                           |
| RNF-15  | Controle de acesso baseado em papéis (RBAC)                                                            | Mínimo 5 papéis pré-configurados + customizáveis             |
| RNF-16  | Autenticação multifator (MFA)                                                                          | TOTP (Google Authenticator) e SMS como segundo fator         |
| RNF-17  | Trilha de auditoria imutável (append-only)                                                             | Todas as ações de criação, edição e deleção registradas com: user_id, timestamp, IP, action, before/after |
| RNF-18  | Conformidade total com LGPD                                                                            | Consentimento explícito, direitos do titular (acesso, portabilidade, eliminação), DPO designado, DPIA documentado |
| RNF-19  | Proteção contra OWASP Top 10                                                                           | Pentest anual + scan automatizado contínuo (SAST/DAST)       |
| RNF-20  | Política de senhas                                                                                     | Mínimo 12 caracteres, complexidade obrigatória, expiração configurável, bloqueio após 5 tentativas |
| RNF-21  | Isolamento de dados entre tenants                                                                      | Schema-per-tenant ou row-level security com testes automatizados de isolamento |

## 5.4. Disponibilidade

| ID      | Requisito                                                                                              | Métrica / Critério de Aceitação                             |
|---------|--------------------------------------------------------------------------------------------------------|--------------------------------------------------------------|
| RNF-22  | SLA de disponibilidade                                                                                  | 99.5% mensal (≤ 3h37min de downtime/mês)                    |
| RNF-23  | Arquitetura de failover automático                                                                     | Deploy multi-AZ com failover ≤ 30 segundos                  |
| RNF-24  | Janela de manutenção programada                                                                        | Máx. 2h/mês, preferencialmente domingo 02h-04h (Brasília)   |
| RNF-25  | Recovery Point Objective (RPO)                                                                         | ≤ 1 hora (perda máxima de dados em caso de desastre)        |
| RNF-26  | Recovery Time Objective (RTO)                                                                          | ≤ 4 horas                                                    |

## 5.5. Escalabilidade

| ID      | Requisito                                                                                              | Métrica / Critério de Aceitação                             |
|---------|--------------------------------------------------------------------------------------------------------|--------------------------------------------------------------|
| RNF-27  | Arquitetura de microsserviços                                                                          | Cada módulo funcional como serviço independente, deployável e escalável individualmente |
| RNF-28  | Escalabilidade horizontal                                                                              | Auto-scaling baseado em CPU/memória ≥ 70% com HPA (Kubernetes) |
| RNF-29  | Suporte a crescimento da base                                                                          | ≥ 10 milhões de registros de legislação/obrigações sem degradação |
| RNF-30  | Suporte a multi-tenant escalável                                                                       | ≥ 500 organizações (tenants) simultâneas                     |

---

# 6. Requisitos de Dados

## 6.1. Modelo Conceitual de Entidades

```mermaid
erDiagram
    ORGANIZACAO ||--|{ UNIDADE : "possui"
    ORGANIZACAO ||--|{ USUARIO : "emprega"
    UNIDADE ||--|{ PERFIL_REGULATORIO : "define"
    PERFIL_REGULATORIO ||--|{ OBRIGACAO : "identifica"
    OBRIGACAO }|--|| LEGISLACAO : "deriva de"
    OBRIGACAO ||--o{ EVIDENCIA : "requer"
    OBRIGACAO ||--o{ PLANO_ACAO : "gera"
    OBRIGACAO ||--o{ RISCO : "associa"
    LEGISLACAO ||--o{ ATUALIZACAO : "sofre"
    PLANO_ACAO ||--|{ TAREFA : "contém"
    TAREFA }|--|| USUARIO : "atribuída a"
    PLANO_ACAO ||--o{ COMENTARIO : "recebe"
    RISCO ||--o{ PLANO_MITIGACAO : "tratado por"
    UNIDADE ||--o{ LICENCA : "possui"
    LICENCA ||--|{ CONDICIONANTE : "estabelece"
    UNIDADE ||--o{ AUDITORIA : "sofre"
    AUDITORIA ||--|{ ACHADO : "contém"
    ACHADO ||--o| PLANO_ACAO : "gera"
    USUARIO ||--o{ NOTIFICACAO : "recebe"
    USUARIO ||--o{ CONSULTORIA : "solicita"
    ORGANIZACAO ||--o{ RELATORIO : "gera"

    ORGANIZACAO {
        uuid id PK
        string razao_social
        string cnpj
        string segmento
        enum porte
        timestamp criado_em
    }

    UNIDADE {
        uuid id PK
        uuid organizacao_id FK
        string nome
        string uf
        string municipio
        string cnae_principal
        string[] cnaes_secundarios
        string endereco
        boolean ativo
    }

    USUARIO {
        uuid id PK
        uuid organizacao_id FK
        string nome
        string email
        enum papel
        boolean mfa_ativo
        timestamp ultimo_acesso
        boolean ativo
    }

    LEGISLACAO {
        uuid id PK
        string tipo_normativo
        string numero
        date data_publicacao
        enum esfera
        string uf
        string municipio
        string orgao_emissor
        string ementa
        text texto_integral
        enum status
        string[] temas
        string[] palavras_chave
        timestamp atualizado_em
    }

    OBRIGACAO {
        uuid id PK
        uuid legislacao_id FK
        string artigo_dispositivo
        text texto_legal
        text traducao_acessivel
        text roteiro_implementacao
        enum periodicidade
        string[] evidencias_recomendadas
        enum criticidade
        string[] criterios_incidencia
    }

    PERFIL_REGULATORIO {
        uuid id PK
        uuid unidade_id FK
        jsonb respostas_fdr
        timestamp preenchido_em
        uuid preenchido_por FK
        enum status
    }

    EVIDENCIA {
        uuid id PK
        uuid obrigacao_id FK
        uuid unidade_id FK
        string nome_arquivo
        string tipo_arquivo
        string url_storage
        integer versao
        uuid enviado_por FK
        timestamp enviado_em
        date data_validade
        enum status
    }

    PLANO_ACAO {
        uuid id PK
        uuid obrigacao_id FK
        uuid risco_id FK
        uuid achado_id FK
        string titulo
        text descricao_problema
        text analise_causa_raiz
        enum fase_pdca
        uuid criado_por FK
        timestamp criado_em
        date prazo
        enum status
    }

    TAREFA {
        uuid id PK
        uuid plano_acao_id FK
        string descricao
        uuid responsavel_id FK
        date prazo
        enum status
        text observacoes
    }

    RISCO {
        uuid id PK
        uuid obrigacao_id FK
        uuid unidade_id FK
        string descricao
        text causa_potencial
        text consequencia
        integer probabilidade
        integer impacto_financeiro
        integer impacto_reputacional
        integer impacto_legal
        integer impacto_ambiental
        integer impacto_humano
        decimal score_criticidade
        enum classificacao
        timestamp avaliado_em
    }

    LICENCA {
        uuid id PK
        uuid unidade_id FK
        enum tipo
        string numero
        string orgao_emissor
        date data_emissao
        date data_validade
        enum status
        string url_documento
    }

    CONDICIONANTE {
        uuid id PK
        uuid licenca_id FK
        string descricao
        date prazo
        enum periodicidade
        uuid responsavel_id FK
        enum status
    }

    AUDITORIA {
        uuid id PK
        uuid unidade_id FK
        string titulo
        date data_inicio
        date data_fim
        uuid auditor_lider_id FK
        enum tipo
        enum status
        text resumo_executivo
    }

    ACHADO {
        uuid id PK
        uuid auditoria_id FK
        uuid obrigacao_id FK
        enum classificacao
        text descricao
        text evidencia_objetiva
        enum status
    }

    NOTIFICACAO {
        uuid id PK
        uuid usuario_id FK
        string titulo
        text mensagem
        enum tipo
        enum criticidade
        boolean lida
        timestamp criada_em
        timestamp lida_em
    }

    ATUALIZACAO {
        uuid id PK
        uuid legislacao_id FK
        enum tipo_atualizacao
        text resumo
        date data_publicacao
        timestamp processada_em
        boolean curada
    }

    CONSULTORIA {
        uuid id PK
        uuid usuario_id FK
        uuid obrigacao_id FK
        text pergunta
        text resposta
        uuid consultor_id FK
        timestamp perguntada_em
        timestamp respondida_em
        integer avaliacao_nps
    }
```

## 6.2. Descrição das Entidades Principais

| Entidade              | Descrição                                                                                           |
|-----------------------|-----------------------------------------------------------------------------------------------------|
| **Organização**       | Entidade raiz do tenant. Representa a empresa cliente com CNPJ, segmento, porte e metadata          |
| **Unidade**           | Planta, filial ou escritório da organização, com localização e CNAEs que determinam aplicabilidade   |
| **Usuário**           | Indivíduo com acesso ao sistema, vinculado a papéis RBAC e organização                               |
| **Legislação**        | Norma legal ou regulatória com texto integral, classificação temática e status de vigência           |
| **Obrigação**         | Requisito granular derivado de legislação, com tradução acessível e roteiro de implementação         |
| **Perfil Regulatório**| Resultado do FDR que define quais obrigações são aplicáveis a cada unidade                           |
| **Evidência**         | Documento, laudo ou registro que comprova o atendimento a uma obrigação                              |
| **Plano de Ação**     | Conjunto estruturado de ações PDCA para tratamento de não conformidade ou mitigação de risco        |
| **Tarefa**            | Ação individual dentro de um plano de ação, com responsável e prazo                                  |
| **Risco**             | Registro de risco regulatório ou operacional com avaliação multi-dimensional                        |
| **Licença**           | Autorização ou permissão emitida por órgão regulador, com condicionantes e validade                 |
| **Condicionante**     | Requisito específico vinculado a uma licença, com prazo e periodicidade de atendimento              |
| **Auditoria**         | Eventos de verificação formal da conformidade, com achados e relatório                               |
| **Achado**            | Resultado individual de um item auditado (conformidade, NC, observação, OFI)                        |
| **Notificação**       | Comunicação assíncrona ao usuário sobre evento relevante no sistema                                  |
| **Atualização**       | Registro de mudança em legislação existente (alteração, revogação, republicação)                    |
| **Consultoria**       | Registro de interação entre usuário e consultor jurídico                                             |

## 6.3. Estratégia de Dados e Conformidade LGPD

### 6.3.1. Dados Pessoais Tratados

| Categoria          | Dados                                           | Base Legal (LGPD)                       | Retenção                              |
|--------------------|--------------------------------------------------|-----------------------------------------|---------------------------------------|
| Dados de Cadastro  | Nome, e-mail, telefone do usuário                | Execução de contrato (Art. 7°, V)       | Duração do contrato + 5 anos          |
| Dados de Acesso    | IP, dispositivo, geolocalização, sessões         | Legítimo interesse (Art. 7°, IX)        | 12 meses rolling                      |
| Dados de Atividade | Ações realizadas, consultas, uploads             | Execução de contrato (Art. 7°, V)       | Duração do contrato + 5 anos          |
| Dados de Consultoria| Perguntas feitas a consultores                  | Execução de contrato (Art. 7°, V)       | Duração do contrato + 2 anos          |

### 6.3.2. Direitos do Titular

| Direito                        | Implementação no Sistema                                                          |
|--------------------------------|-----------------------------------------------------------------------------------|
| Acesso (Art. 18, II)          | Exportação completa dos dados pessoais via Configurações > Meus Dados > Exportar  |
| Correção (Art. 18, III)       | Edição direta de dados cadastrais pelo próprio usuário                            |
| Eliminação (Art. 18, VI)      | Solicitação via ticket ao DPO; anonimização via job batch com confirmação          |
| Portabilidade (Art. 18, V)    | Export em JSON/CSV de todos os dados do titular e da organização                   |
| Revogação (Art. 18, IX)       | Funcionalidade de opt-out de comunicações não essenciais                           |

### 6.3.3. Medidas Técnicas

- **Anonimização:** dados pessoais são anonimizados (hash irreversível) em registros históricos após o período de retenção;
- **Pseudonimização:** dados pessoais em ambientes de desenvolvimento/teste são pseudonimizados;
- **Minimização:** coleta apenas dos dados estritamente necessários para a funcionalidade;
- **Privacy by Design:** DPIA (Data Protection Impact Assessment) conduzido antes de cada novo módulo;
- **DPO designado:** com canal de comunicação acessível via sistema.

## 6.4. Política de Backup e Recuperação

| Aspecto                    | Especificação                                                                  |
|----------------------------|--------------------------------------------------------------------------------|
| **Frequência de backup**   | Incremental a cada 1h; Full diário às 02h (Brasília)                           |
| **Retenção de backups**    | Diários: 30 dias; Semanais: 12 semanas; Mensais: 24 meses                     |
| **Armazenamento**          | Região primária + réplica em região geográfica secundária (mínimo 500km)       |
| **Criptografia de backup** | AES-256 com chaves gerenciadas por KMS do cloud provider                       |
| **Teste de restauração**   | Drill trimestral com relatório documentado                                     |
| **Exportação completa**    | Funcionalidade de data portability: export integral dos dados da organização em JSON/CSV + documentos em ZIP |

---

# 7. Restrições

## 7.1. Stack Tecnológica Sugerida

| Camada             | Tecnologia Recomendada                        | Justificativa                                                                 |
|--------------------|-----------------------------------------------|-------------------------------------------------------------------------------|
| **Back-end**       | Python (FastAPI) ou Java (Spring Boot)         | FastAPI: alta performance, async nativo, ótima DX. Spring Boot: ecossistema maduro, forte em enterprise |
| **Front-end**      | React (Next.js) ou Angular                     | React/Next: SSR, performance, ecossistema maduro. Angular: tipagem forte, adequado para enterprise |
| **Banco Relacional** | PostgreSQL 16+                               | Row-level security para multi-tenancy, JSONB para flexibilidade, extensões maduras |
| **Busca Full-text** | Elasticsearch 8+ ou OpenSearch                | Indexação de textos legais, highlighting, aggregations para analytics         |
| **Cache**          | Redis 7+                                       | Cache de sessões, rate limiting, filas de jobs leves                          |
| **Fila/Mensageria**| RabbitMQ ou Amazon SQS/SNS                     | Processamento assíncrono de coleta, curadoria e notificações                 |
| **Object Storage** | S3 (AWS), Blob Storage (Azure) ou GCS (GCP)   | Armazenamento de evidências, documentos e backups                            |
| **Containerização**| Docker + Kubernetes (EKS/AKS/GKE)             | Orquestração, auto-scaling horizontal, deploy zero-downtime                  |
| **IaC**            | Terraform ou Pulumi                            | Infraestrutura declarativa, reprodutível e versionada                        |
| **CI/CD**          | GitHub Actions ou GitLab CI                    | Pipelines de build, test, scan e deploy automatizados                        |
| **Observabilidade**| Prometheus + Grafana + OpenTelemetry + ELK     | Métricas, logs centralizados, tracing distribuído                            |
| **Autenticação**   | Keycloak ou Auth0                              | SSO (SAML/OIDC), MFA, gerenciamento de sessões                              |

## 7.2. Restrições de Infraestrutura

| ID     | Restrição                                                                                               |
|--------|---------------------------------------------------------------------------------------------------------|
| RT-01  | Deploy em cloud pública (AWS, Azure ou GCP) com suporte a região São Paulo (sa-east-1 / brazilsouth)   |
| RT-02  | Certificado SSL/TLS gerenciado e auto-renovável                                                         |
| RT-03  | WAF (Web Application Firewall) ativo com regras OWASP                                                   |
| RT-04  | DDoS protection (AWS Shield / Azure DDoS / Cloud Armor)                                                |
| RT-05  | Logs de infraestrutura retidos por pelo menos 12 meses                                                  |
| RT-06  | Separação de ambientes: desenvolvimento, staging e produção com isolamento de rede                      |

## 7.3. Restrições Linguísticas e de Localização

| ID     | Restrição                                                                                               |
|--------|---------------------------------------------------------------------------------------------------------|
| RL-01  | Toda a interface do sistema deve ser em português do Brasil (pt-BR)                                     |
| RL-02  | Toda a documentação técnica e de usuário deve ser em português do Brasil                                |
| RL-03  | Suporte a terminologia jurídica brasileira, incluindo referências a dispositivos legais (artigos, incisos, parágrafos, alíneas) |
| RL-04  | Datas no formato brasileiro (DD/MM/AAAA); moeda em R$ (BRL)                                            |
| RL-05  | Timezone padrão: America/Sao_Paulo (BRT/BRST), com suporte a múltiplos fusos brasileiros (Manaus, Fernando de Noronha etc.) |
| RL-06  | Calendario de feriados nacionais e estaduais atualizado anualmente para cálculo de prazos em dias úteis |

---

## Apêndice A — Rastreabilidade de Requisitos

| Requisito      | Módulo | Prioridade | Concorrente de Referência       | Capacidade (Seção 2.2) |
|----------------|--------|------------|---------------------------------|------------------------|
| RF-4.1-001     | 4.1    | Must       | Ius Natura (F.H.I) + Lema       | C1                     |
| RF-4.1-002     | 4.1    | Must       | Ius Natura (CAL®)                | C1                     |
| RF-4.1-003     | 4.1    | Must       | Lema Ambiental                   | C1                     |
| RF-4.2-001     | 4.2    | Must       | Ius Natura + Lema                | C2                     |
| RF-4.2-002     | 4.2    | Must       | Ius Natura + GreenLegis          | C2                     |
| RF-4.2-003     | 4.2    | Should     | Lema Ambiental                   | C2                     |
| RF-4.3-001     | 4.3    | Must       | GreenLegis + Lema                | C3                     |
| RF-4.3-002     | 4.3    | Must       | Lema Ambiental                   | C3                     |
| RF-4.3-003     | 4.3    | Must       | GreenLegis + Lema                | C3                     |
| RF-4.4-001     | 4.4    | Must       | GreenLegis (PDCA)                | C4                     |
| RF-4.4-002     | 4.4    | Must       | SOGI (TNC)                       | C4                     |
| RF-4.4-003     | 4.4    | Must       | SOGI (Administrativo)            | C4                     |
| RF-4.5-001     | 4.5    | Should     | SOGI (ISO 31000)                 | C5                     |
| RF-4.5-002     | 4.5    | Should     | Lema Ambiental                   | C5                     |
| RF-4.5-003     | 4.5    | Should     | SOGI (Gestão de Riscos)          | C5                     |
| RF-4.6-001     | 4.6    | Must       | GreenLegis + SOGI (LIRA)         | C6                     |
| RF-4.6-002     | 4.6    | Must       | Lema + GreenLegis                | C6                     |
| RF-4.6-003     | 4.6    | Must       | SOGI (Painéis de bordo)          | C6                     |
| RF-4.7-001     | 4.7    | Should     | SOGI (Auditoria)                 | C7                     |
| RF-4.7-002     | 4.7    | Should     | SOGI (Licenças) + Lema           | C7                     |
| RF-4.7-003     | 4.7    | Should     | SOGI (TNC)                       | C7                     |
| RF-4.8-001     | 4.8    | Could      | Ius Natura (consultoria)         | C8                     |
| RF-4.8-002     | 4.8    | Could      | GreenLegis (API)                 | C8                     |
| RF-4.8-003     | 4.8    | Could      | GreenLegis (API)                 | C8                     |

---

## Apêndice B — Glossário de Prioridades MoSCoW

| Prioridade | Significado                                                                   | Releases |
|------------|-------------------------------------------------------------------------------|----------|
| **Must**   | Indispensável para o MVP. Sem ele, o produto não é viável                     | R1 (MVP) |
| **Should** | Altamente desejável. Agrega valor competitivo significativo                   | R2       |
| **Could**  | Desejável, mas dispensável sem impacto crítico                                | R3+      |
| **Won't**  | Fora do escopo atual, documentado para futuras versões                        | Backlog  |

---

## Apêndice C — Critérios de Aceitação Consolidados

### Módulo 4.1 — Inteligência Regulatória
- [ ] FDR preenchível em ≤ 45 min por novo usuário
- [ ] Motor de regras retorna obrigações aplicáveis em ≤ 5 segundos
- [ ] Precisão do motor de regras ≥ 90% (validação com base curada de 3 organizações piloto)
- [ ] Busca full-text com highlighting funcional em base de ≥ 100.000 legislações

### Módulo 4.2 — Monitoramento
- [ ] Coleta automática do DOU e ≥ 5 Diários Estaduais concluída até 08h diariamente
- [ ] Notificação de alta criticidade entregue em ≤ 15 min após curadoria
- [ ] Escalação automática funcional após 48h sem interação

### Módulo 4.3 — Obrigações e Evidências
- [ ] 100% das obrigações com tradução acessível (validação com usuários não juristas)
- [ ] Upload de evidências ≤ 100MB por arquivo, com controle de versão funcional
- [ ] Alertas de vencimento disparados nos marcos D-30, D-15, D-7, D-1

### Módulo 4.4 — Workflow PDCA
- [ ] Plano de ação criável a partir de obrigação NC, risco ou achado de auditoria
- [ ] Árvore de Porquês com até 5 níveis funcionais
- [ ] Trilha de auditoria imutável com ≥ 99.99% de integridade

### Módulo 4.5 — Gestão de Riscos
- [ ] Matriz configurável de 3×3 até 5×5
- [ ] Heatmap renderizado com ≤ 3 segundos para ≥ 200 riscos
- [ ] Score de risco residual recalculado automaticamente após mitigação

### Módulo 4.6 — Dashboards
- [ ] Dashboard principal carregado em ≤ 3 segundos
- [ ] Exportação PDF com fidelidade visual ≥ 95%
- [ ] Relatório agendado entregue por e-mail no horário programado

### Módulo 4.7 — Auditoria e Licenças
- [ ] Checklist gerado automaticamente a partir das obrigações do escopo
- [ ] Alertas de vencimento de licença disparados nos marcos D-90, D-60, D-30, D-15, D-7, D-1
- [ ] NC de auditoria encaminhada automaticamente ao Módulo 4.4

### Módulo 4.8 — Integração
- [ ] API documentada via Swagger/OpenAPI 3.0
- [ ] Rate limiting funcional e configurável
- [ ] Webhook com retry (3x com backoff exponencial) e dead-letter queue

---

> **Próximos passos:** Este documento deve ser submetido à validação dos stakeholders para aprovação antes de iniciar o design de arquitetura e o planejamento de sprints. Recomenda-se sessão de revisão técnica com a equipe de desenvolvimento e sessão de validação de negócio com os perfis de usuário identificados na Seção 2.3.

---

*Documento gerado em 24 de abril de 2026 — Versão 1.0*
