import Link from "next/link";
import { prisma } from "@/lib/db";
import { lerSessao } from "@/lib/auth";

const CRIT_DOT: Record<string, string> = {
  BAIXA: "dot-baixa",
  MEDIA: "dot-media",
  ALTA: "dot-alta",
  CRITICA: "dot-critica",
};

export default async function PortalClientePage() {
  const sessao = await lerSessao();

  // Obrigações publicadas pelo jurídico = o que o cliente precisa cumprir.
  const obrigacoes = await prisma.obrigacao.findMany({
    where: { publicada: true },
    orderBy: { criticidade: "desc" },
    include: { legislacao: { select: { tipoNormativo: true, numero: true } } },
    take: 100,
  });

  return (
    <>
      <div className="page-header">
        <div className="section-num">§ POR</div>
        <div>
          <div className="eyebrow">Portal do cliente · comprovação</div>
          <h1 className="page-title">
            O que você precisa <em>cumprir</em>.
          </h1>
          <p className="page-lead">
            Olá, {sessao?.nome.split(" ")[0]}. Aqui estão as obrigações aplicáveis
            à sua organização, em linguagem acessível. Em breve você poderá anexar
            os documentos de comprovação (evidências) diretamente em cada
            obrigação.
          </p>
        </div>
      </div>

      <div className="row row-wrap" style={{ gap: "0.75rem", marginBottom: "2rem" }}>
        <Link href="/consultas/nova" className="btn">
          Tenho uma dúvida →
        </Link>
        <Link href="/consultas" className="btn btn-ghost">
          Minhas consultas
        </Link>
      </div>

      {obrigacoes.length === 0 ? (
        <div className="card card-warm">
          <p className="muted" style={{ margin: 0 }}>
            Ainda não há obrigações publicadas para a sua organização. A equipe
            jurídica está preparando seu diagnóstico.
          </p>
        </div>
      ) : (
        <div className="stack">
          {obrigacoes.map((o) => (
            <div className="card" key={o.id}>
              <div className="row between row-wrap" style={{ marginBottom: "0.5rem" }}>
                <strong style={{ fontFamily: "var(--serif)", fontSize: "1.1rem" }}>
                  {o.legislacao.tipoNormativo} {o.legislacao.numero}
                  {o.artigoDispositivo ? ` · ${o.artigoDispositivo}` : ""}
                </strong>
                <span className="list-row-meta">
                  <span className={`dot ${CRIT_DOT[o.criticidade]}`} />{" "}
                  {o.criticidade.toLowerCase()} · {o.periodicidade.toLowerCase()}
                </span>
              </div>
              {o.traducaoAcessivel && (
                <p style={{ margin: "0 0 0.75rem" }}>{o.traducaoAcessivel}</p>
              )}
              {o.evidenciasRecomendadas.length > 0 && (
                <>
                  <div className="eyebrow" style={{ marginBottom: "0.4rem" }}>
                    Evidências recomendadas
                  </div>
                  <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>
                    {o.evidenciasRecomendadas.map((e, i) => (
                      <li key={i} className="muted">
                        {e}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <div style={{ marginTop: "1rem" }}>
                <button className="btn btn-ghost btn-sm" disabled title="Em breve">
                  📎 Anexar comprovação (em breve)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
