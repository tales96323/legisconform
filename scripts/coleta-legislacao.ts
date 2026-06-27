/**
 * Coletor de legislação / monitoramento (MVP do Módulo 4.2).
 *
 * Estratégia (ver pesquisa de fontes no README):
 *  - Querido Diário (API pública REST) → diários oficiais municipais/estaduais já em texto.
 *  - DOU / Imprensa Nacional → publicações federais (dumps + busca).
 *  - LexML (SRU) → enriquecimento da ficha da norma sob demanda.
 *
 * Este script é idempotente e pensado para rodar via cron (ex.: diariamente às 06h):
 *   0 6 * * *  cd /caminho/legisconform && npm run cron:legislacao
 *
 * Por ora consulta o Querido Diário por palavras-chave de conformidade e grava
 * as ocorrências como `Atualizacao`. Se a rede estiver indisponível, encerra
 * graciosamente sem quebrar.
 */
import { PrismaClient, TipoAtualizacao } from "@prisma/client";

const prisma = new PrismaClient();

const QUERIDO_DIARIO =
  process.env.QUERIDO_DIARIO_API ?? "https://queridodiario.ok.org.br/api";

// Termos de interesse — futuramente derivados do perfil regulatório de cada tenant.
const TERMOS = ["licença ambiental", "efluente", "resíduos sólidos", "outorga"];

interface QDGazette {
  territory_name?: string;
  state_code?: string;
  date?: string;
  excerpts?: string[];
  url?: string;
  edition?: string;
}

async function buscarQueridoDiario(termo: string): Promise<QDGazette[]> {
  const url = `${QUERIDO_DIARIO}/gazettes?querystring=${encodeURIComponent(
    termo
  )}&size=10&sort_by=descending_date`;
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        // Alguns endpoints públicos rejeitam requisições sem User-Agent (403).
        "User-Agent": "LegisConform/0.1 (+monitoramento de conformidade)",
      },
    });
    if (!res.ok) {
      console.warn(`  ⚠️  Querido Diário respondeu ${res.status} para "${termo}"`);
      return [];
    }
    const data = (await res.json()) as { gazettes?: QDGazette[] };
    return data.gazettes ?? [];
  } catch (e) {
    console.warn(`  ⚠️  Falha de rede ao consultar "${termo}":`, (e as Error).message);
    return [];
  }
}

async function main() {
  console.log("📡 Coletor de legislação — iniciando varredura…");
  let inseridas = 0;

  for (const termo of TERMOS) {
    console.log(`🔎 Termo: "${termo}"`);
    const gazettes = await buscarQueridoDiario(termo);

    for (const g of gazettes) {
      const titulo = `${g.territory_name ?? "Município"}/${g.state_code ?? "??"} — menção a "${termo}"`;
      const resumo = (g.excerpts ?? []).join(" ").slice(0, 800) || `Publicação que menciona "${termo}".`;
      const dataPublicacao = g.date ? new Date(g.date) : new Date();

      // Idempotência simples: evita duplicar pela url+termo.
      const jaExiste = g.url
        ? await prisma.atualizacao.findFirst({
            where: { urlOrigem: g.url, titulo },
          })
        : null;
      if (jaExiste) continue;

      await prisma.atualizacao.create({
        data: {
          fonte: "QueridoDiario",
          tipo: TipoAtualizacao.NOVA_PUBLICACAO,
          titulo,
          resumo,
          urlOrigem: g.url,
          dataPublicacao,
          curada: false,
        },
      });
      inseridas++;
    }
  }

  console.log(`✅ Varredura concluída. ${inseridas} atualização(ões) nova(s).`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error("❌ Erro no coletor:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
