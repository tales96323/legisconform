import { prisma } from "@/lib/db";

const STATUS_BADGE: Record<string, string> = {
  VIGENTE: "badge-accent",
  ALTERADA: "badge-warning",
  REVOGADA: "badge-negative",
};

export default async function LegislacaoPage() {
  const normas = await prisma.legislacao.findMany({
    orderBy: { dataPublicacao: "desc" },
    include: { _count: { select: { obrigacoes: true } } },
    take: 200,
  });

  return (
    <>
      <div className="page-header">
        <div className="section-num">§ LEG</div>
        <div>
          <div className="eyebrow">Base normativa</div>
          <h1 className="page-title">
            Legislação <em>monitorada</em>.
          </h1>
          <p className="page-lead">
            Normas captadas das fontes oficiais (DOU, LexML, Querido Diário) e
            curadas pela equipe jurídica.
          </p>
        </div>
      </div>

      {normas.length === 0 ? (
        <div className="card card-warm">
          <p className="muted" style={{ margin: 0 }}>
            Base vazia. Rode <span className="mono">npm run db:seed</span> ou{" "}
            <span className="mono">npm run cron:legislacao</span>.
          </p>
        </div>
      ) : (
        <div className="list">
          {normas.map((n, i) => (
            <div className="list-row" key={n.id}>
              <div className="list-row-num">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <div className="list-row-name">
                  {n.tipoNormativo} {n.numero}
                </div>
                <div className="muted" style={{ fontSize: "0.85rem" }}>
                  {n.ementa.slice(0, 140)}
                </div>
              </div>
              <div className="list-row-meta">
                {n._count.obrigacoes} obrig. · {n.esfera.toLowerCase()}
              </div>
              <span className={`badge ${STATUS_BADGE[n.status]}`}>
                {n.status.toLowerCase()}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
