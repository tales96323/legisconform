import Link from "next/link";
import { prisma } from "@/lib/db";
import { lerSessao } from "@/lib/auth";

export default async function DashboardPage() {
  const sessao = await lerSessao();

  const [totObrig, totLegis, consultasAbertas, atualizacoes] = await Promise.all([
    prisma.obrigacao.count({ where: { publicada: true } }),
    prisma.legislacao.count(),
    prisma.consulta.count({ where: { status: { in: ["ABERTA", "EM_ANALISE"] } } }),
    prisma.atualizacao.count(),
  ]);

  const ultimasAtualizacoes = await prisma.atualizacao.findMany({
    orderBy: { processadaEm: "desc" },
    take: 5,
  });

  return (
    <>
      <div className="page-header">
        <div className="section-num">§ 01</div>
        <div>
          <div className="eyebrow">Conformidade · visão geral</div>
          <h1 className="page-title">
            Olá, <em>{sessao?.nome.split(" ")[0]}</em>.
          </h1>
          <p className="page-lead">
            Panorama da postura de conformidade da organização e das mudanças
            normativas recentes.
          </p>
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: "2.5rem" }}>
        <div className="stat">
          <div className="stat-label">Obrigações ativas</div>
          <div className="stat-value">{totObrig}</div>
          <div className="stat-delta">publicadas pelo jurídico</div>
        </div>
        <div className="stat">
          <div className="stat-label">Normas na base</div>
          <div className="stat-value">{totLegis}</div>
          <div className="stat-delta">federais, estaduais, municipais</div>
        </div>
        <div className="stat">
          <div className="stat-label">Consultas em aberto</div>
          <div className="stat-value">{consultasAbertas}</div>
          <div className="stat-delta">aguardando jurídico</div>
        </div>
        <div className="stat">
          <div className="stat-label">Atualizações captadas</div>
          <div className="stat-value">{atualizacoes}</div>
          <div className="stat-delta">monitoramento de fontes</div>
        </div>
      </div>

      <div className="row between" style={{ marginBottom: "0.5rem" }}>
        <h2 style={{ fontSize: "1.4rem" }}>Atualizações normativas recentes</h2>
        <Link href="/consultas" className="btn btn-ghost btn-sm">
          Abrir consulta jurídica
        </Link>
      </div>

      {ultimasAtualizacoes.length === 0 ? (
        <div className="card card-warm">
          <p className="muted" style={{ margin: 0 }}>
            Nenhuma atualização captada ainda. Rode o coletor de legislação
            (<span className="mono">npm run cron:legislacao</span>) para popular o
            monitoramento a partir das fontes oficiais.
          </p>
        </div>
      ) : (
        <div className="list">
          {ultimasAtualizacoes.map((a, i) => (
            <div className="list-row" key={a.id}>
              <div className="list-row-num">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <div className="list-row-name">{a.titulo}</div>
                <div className="muted" style={{ fontSize: "0.85rem" }}>
                  {a.resumo.slice(0, 140)}
                  {a.resumo.length > 140 ? "…" : ""}
                </div>
              </div>
              <div className="list-row-meta">{a.fonte}</div>
              <span className="badge badge-neutral">
                {a.tipo.replace("_", " ").toLowerCase()}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
