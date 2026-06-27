import Link from "next/link";
import { prisma } from "@/lib/db";

const STATUS_BADGE: Record<string, string> = {
  ABERTA: "badge-warning",
  EM_ANALISE: "badge-accent",
  RESPONDIDA: "badge-neutral",
  ENCERRADA: "badge-neutral",
};

const CRIT_DOT: Record<string, string> = {
  BAIXA: "dot-baixa",
  MEDIA: "dot-media",
  ALTA: "dot-alta",
  CRITICA: "dot-critica",
};

export default async function PortalJuridicoPage() {
  const [abertas, emAnalise, respondidas, obrigPendentes] = await Promise.all([
    prisma.consulta.count({ where: { status: "ABERTA" } }),
    prisma.consulta.count({ where: { status: "EM_ANALISE" } }),
    prisma.consulta.count({ where: { status: "RESPONDIDA" } }),
    prisma.obrigacao.count({ where: { publicada: false } }),
  ]);

  const fila = await prisma.consulta.findMany({
    where: { status: { in: ["ABERTA", "EM_ANALISE"] } },
    orderBy: [{ criticidade: "desc" }, { criadaEm: "asc" }],
    include: {
      autor: { select: { nome: true } },
      organizacao: { select: { razaoSocial: true } },
      obrigacao: { select: { artigoDispositivo: true } },
    },
    take: 30,
  });

  return (
    <>
      <div className="page-header">
        <div className="section-num">§ JUR</div>
        <div>
          <div className="eyebrow">Portal Jurídico · curadoria e consultoria</div>
          <h1 className="page-title">
            Fila de <em>consultas</em> e entendimentos.
          </h1>
          <p className="page-lead">
            Responda às dúvidas de interpretação dos clientes e mantenha as
            obrigações traduzidas em linguagem acessível — o que cada empresa
            precisa, de fato, cumprir.
          </p>
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: "2.5rem" }}>
        <div className="stat">
          <div className="stat-label">Consultas abertas</div>
          <div className="stat-value">{abertas}</div>
          <div className="stat-delta">aguardando triagem</div>
        </div>
        <div className="stat">
          <div className="stat-label">Em análise</div>
          <div className="stat-value">{emAnalise}</div>
          <div className="stat-delta">assumidas por você/equipe</div>
        </div>
        <div className="stat">
          <div className="stat-label">Respondidas</div>
          <div className="stat-value">{respondidas}</div>
          <div className="stat-delta">aguardando retorno do cliente</div>
        </div>
        <div className="stat">
          <div className="stat-label">Obrigações a publicar</div>
          <div className="stat-value">{obrigPendentes}</div>
          <div className="stat-delta">
            <Link href="/juridico/obrigacoes">revisar →</Link>
          </div>
        </div>
      </div>

      <div className="row between" style={{ marginBottom: "0.5rem" }}>
        <h2 style={{ fontSize: "1.4rem" }}>Fila de atendimento</h2>
        <Link href="/juridico/obrigacoes/nova" className="btn btn-sm">
          + Nova obrigação
        </Link>
      </div>

      {fila.length === 0 ? (
        <div className="card card-warm">
          <p className="muted" style={{ margin: 0 }}>
            Nenhuma consulta na fila. Quando um cliente ou analista enviar uma
            dúvida, ela aparece aqui priorizada por criticidade.
          </p>
        </div>
      ) : (
        <div className="list">
          {fila.map((c, i) => (
            <Link
              key={c.id}
              href={`/juridico/consultas/${c.id}`}
              className="list-row"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="list-row-num">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <div className="list-row-name">{c.titulo}</div>
                <div className="muted" style={{ fontSize: "0.85rem" }}>
                  {c.organizacao?.razaoSocial ?? "—"} · {c.autor.nome}
                  {c.tema ? ` · ${c.tema}` : ""}
                </div>
              </div>
              <div className="list-row-meta">
                <span className={`dot ${CRIT_DOT[c.criticidade]}`} />{" "}
                {c.criticidade.toLowerCase()}
              </div>
              <span className={`badge ${STATUS_BADGE[c.status]}`}>
                {c.status.replace("_", " ").toLowerCase()}
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
