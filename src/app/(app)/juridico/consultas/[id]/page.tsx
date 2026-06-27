import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { responderConsulta, assumirConsulta } from "../../actions";

function fmt(d: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(d);
}

export default async function ConsultaDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const consulta = await prisma.consulta.findUnique({
    where: { id },
    include: {
      autor: { select: { nome: true, email: true } },
      consultor: { select: { nome: true } },
      organizacao: { select: { razaoSocial: true } },
      unidade: { select: { nome: true, uf: true } },
      obrigacao: {
        include: { legislacao: { select: { tipoNormativo: true, numero: true } } },
      },
      respostas: {
        include: { autor: { select: { nome: true } } },
        orderBy: { criadaEm: "asc" },
      },
    },
  });

  if (!consulta) notFound();

  return (
    <>
      <div style={{ paddingTop: "2rem" }}>
        <Link href="/juridico" className="eyebrow">
          ← Voltar à fila
        </Link>
      </div>

      <div className="page-header" style={{ paddingTop: "1rem" }}>
        <div className="section-num">§</div>
        <div style={{ flex: 1 }}>
          <div className="row between row-wrap">
            <div className="eyebrow">
              {consulta.organizacao?.razaoSocial ?? "—"}
              {consulta.unidade ? ` · ${consulta.unidade.nome}` : ""}
            </div>
            <span className="badge badge-accent">
              {consulta.status.replace("_", " ").toLowerCase()}
            </span>
          </div>
          <h1 className="page-title">{consulta.titulo}</h1>
          <p className="page-lead">{consulta.pergunta}</p>
          <div className="row row-wrap" style={{ gap: "1rem", marginTop: "0.5rem" }}>
            <span className="list-row-meta">Por {consulta.autor.nome}</span>
            <span className="list-row-meta">{fmt(consulta.criadaEm)}</span>
            {consulta.obrigacao?.legislacao && (
              <span className="badge badge-neutral">
                {consulta.obrigacao.legislacao.tipoNormativo}{" "}
                {consulta.obrigacao.legislacao.numero}
              </span>
            )}
          </div>
        </div>
      </div>

      {consulta.status === "ABERTA" && (
        <form action={assumirConsulta} style={{ marginBottom: "1.5rem" }}>
          <input type="hidden" name="consultaId" value={consulta.id} />
          <button className="btn btn-ghost btn-sm" type="submit">
            Assumir esta consulta
          </button>
        </form>
      )}

      <hr className="rule" />

      <h2 style={{ fontSize: "1.3rem", marginBottom: "1rem" }}>Histórico</h2>
      <div className="stack" style={{ marginBottom: "2rem" }}>
        {consulta.respostas.length === 0 && (
          <p className="muted">Sem respostas ainda.</p>
        )}
        {consulta.respostas.map((r) => (
          <div
            key={r.id}
            className={r.interna ? "card card-warm" : "card"}
            style={{ padding: "1rem 1.25rem" }}
          >
            <div className="row between" style={{ marginBottom: "0.4rem" }}>
              <strong style={{ fontFamily: "var(--serif)" }}>
                {r.autor.nome}
              </strong>
              <span className="list-row-meta">
                {r.interna && (
                  <span className="badge badge-warning" style={{ marginRight: 8 }}>
                    nota interna
                  </span>
                )}
                {fmt(r.criadaEm)}
              </span>
            </div>
            <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{r.conteudo}</p>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: "1.3rem", marginBottom: "1rem" }}>Responder</h2>
      <form action={responderConsulta} className="card">
        <input type="hidden" name="consultaId" value={consulta.id} />
        <div className="field">
          <label htmlFor="conteudo">Parecer / resposta</label>
          <textarea
            id="conteudo"
            name="conteudo"
            className="textarea"
            placeholder="Explique, em linguagem acessível, o que a empresa precisa fazer para cumprir…"
            required
          />
        </div>
        <div className="row row-wrap" style={{ gap: "1.5rem", marginBottom: "1rem" }}>
          <label className="row" style={{ gap: "0.4rem" }}>
            <input type="checkbox" name="interna" /> Nota interna (não visível ao
            cliente)
          </label>
          <label className="row" style={{ gap: "0.4rem" }}>
            <input type="checkbox" name="encerrar" /> Encerrar consulta
          </label>
        </div>
        <button className="btn" type="submit">
          Enviar resposta
        </button>
      </form>
    </>
  );
}
