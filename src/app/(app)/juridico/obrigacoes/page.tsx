import Link from "next/link";
import { prisma } from "@/lib/db";
import { alternarPublicacao } from "../actions";

const CRIT_DOT: Record<string, string> = {
  BAIXA: "dot-baixa",
  MEDIA: "dot-media",
  ALTA: "dot-alta",
  CRITICA: "dot-critica",
};

export default async function ObrigacoesPage() {
  const obrigacoes = await prisma.obrigacao.findMany({
    orderBy: { atualizadoEm: "desc" },
    include: {
      legislacao: { select: { tipoNormativo: true, numero: true, ementa: true } },
    },
  });

  return (
    <>
      <div className="page-header">
        <div className="section-num">§ OBR</div>
        <div style={{ flex: 1 }}>
          <div className="row between row-wrap">
            <div>
              <div className="eyebrow">Curadoria · entendimento do que cumprir</div>
              <h1 className="page-title">
                Obrigações <em>traduzidas</em>.
              </h1>
            </div>
            <Link href="/juridico/obrigacoes/nova" className="btn">
              + Nova obrigação
            </Link>
          </div>
          <p className="page-lead">
            Cada obrigação converte o texto legal em &ldquo;o que isso significa
            na prática&rdquo;, com roteiro e evidências. Só as{" "}
            <strong>publicadas</strong> aparecem para o cliente.
          </p>
        </div>
      </div>

      {obrigacoes.length === 0 ? (
        <div className="card card-warm">
          <p className="muted" style={{ margin: 0 }}>
            Nenhuma obrigação cadastrada. Comece criando a partir de uma norma da
            base.
          </p>
        </div>
      ) : (
        <div className="list">
          {obrigacoes.map((o, i) => (
            <div className="list-row" key={o.id}>
              <div className="list-row-num">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <div className="list-row-name">
                  {o.legislacao.tipoNormativo} {o.legislacao.numero}
                  {o.artigoDispositivo ? ` · ${o.artigoDispositivo}` : ""}
                </div>
                <div className="muted" style={{ fontSize: "0.85rem" }}>
                  {o.traducaoAcessivel?.slice(0, 120) ?? o.textoLegal.slice(0, 120)}
                  …
                </div>
              </div>
              <div className="list-row-meta">
                <span className={`dot ${CRIT_DOT[o.criticidade]}`} />{" "}
                {o.criticidade.toLowerCase()}
              </div>
              <form action={alternarPublicacao}>
                <input type="hidden" name="id" value={o.id} />
                <button
                  type="submit"
                  className={`badge ${o.publicada ? "badge-accent" : "badge-neutral"}`}
                  style={{ cursor: "pointer", border: "none" }}
                  title="Alternar publicação"
                >
                  {o.publicada ? "publicada" : "rascunho"}
                </button>
              </form>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
