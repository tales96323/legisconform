import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { lerSessao } from "@/lib/auth";

function fmt(d: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(d);
}

export default async function MinhaConsultaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sessao = await lerSessao();
  if (!sessao) redirect("/login");

  const consulta = await prisma.consulta.findUnique({
    where: { id },
    include: {
      respostas: {
        where: { interna: false }, // cliente não vê notas internas
        include: { autor: { select: { nome: true } } },
        orderBy: { criadaEm: "asc" },
      },
    },
  });

  if (!consulta) notFound();
  // Cliente só acessa as próprias consultas.
  if (consulta.autorId !== sessao.sub && sessao.papel === "CLIENTE") notFound();

  return (
    <>
      <div style={{ paddingTop: "2rem" }}>
        <Link href="/consultas" className="eyebrow">
          ← Minhas consultas
        </Link>
      </div>
      <div className="page-header" style={{ paddingTop: "1rem" }}>
        <div className="section-num">§</div>
        <div style={{ flex: 1 }}>
          <div className="row between row-wrap">
            <div className="eyebrow">{consulta.tema ?? "Consulta"}</div>
            <span className="badge badge-accent">
              {consulta.status.replace("_", " ").toLowerCase()}
            </span>
          </div>
          <h1 className="page-title">{consulta.titulo}</h1>
          <p className="page-lead">{consulta.pergunta}</p>
          <span className="list-row-meta">{fmt(consulta.criadaEm)}</span>
        </div>
      </div>

      <hr className="rule" />
      <h2 style={{ fontSize: "1.3rem", marginBottom: "1rem" }}>Respostas do jurídico</h2>
      {consulta.respostas.length === 0 ? (
        <div className="card card-warm">
          <p className="muted" style={{ margin: 0 }}>
            Sua consulta está na fila. Você será respondido em breve.
          </p>
        </div>
      ) : (
        <div className="stack">
          {consulta.respostas.map((r) => (
            <div className="card" key={r.id}>
              <div className="row between" style={{ marginBottom: "0.4rem" }}>
                <strong style={{ fontFamily: "var(--serif)" }}>{r.autor.nome}</strong>
                <span className="list-row-meta">{fmt(r.criadaEm)}</span>
              </div>
              <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{r.conteudo}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
