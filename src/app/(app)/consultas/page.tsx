import Link from "next/link";
import { prisma } from "@/lib/db";
import { lerSessao } from "@/lib/auth";

const STATUS_BADGE: Record<string, string> = {
  ABERTA: "badge-warning",
  EM_ANALISE: "badge-accent",
  RESPONDIDA: "badge-accent",
  ENCERRADA: "badge-neutral",
};

function fmt(d: Date) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" }).format(d);
}

export default async function ConsultasPage() {
  const sessao = await lerSessao();
  if (!sessao) return null;

  // Cliente vê as próprias; jurídico/admin veem todas.
  const ehJuridico = sessao.papel === "JURIDICO" || sessao.papel === "ADMIN";
  const consultas = await prisma.consulta.findMany({
    where: ehJuridico ? {} : { autorId: sessao.sub },
    orderBy: { atualizadaEm: "desc" },
    include: { respostas: { select: { id: true, interna: true } } },
    take: 50,
  });

  return (
    <>
      <div className="page-header">
        <div className="section-num">§ CON</div>
        <div style={{ flex: 1 }}>
          <div className="row between row-wrap">
            <div>
              <div className="eyebrow">Consultoria jurídica</div>
              <h1 className="page-title">
                {ehJuridico ? "Todas as consultas" : "Minhas consultas"}
              </h1>
            </div>
            <Link href="/consultas/nova" className="btn">
              + Nova consulta
            </Link>
          </div>
          <p className="page-lead">
            Tire dúvidas sobre o que precisa ser cumprido. A equipe jurídica
            responde em linguagem acessível.
          </p>
        </div>
      </div>

      {consultas.length === 0 ? (
        <div className="card card-warm">
          <p className="muted" style={{ margin: 0 }}>
            Você ainda não abriu consultas. Clique em{" "}
            <strong>+ Nova consulta</strong> para enviar uma dúvida ao jurídico.
          </p>
        </div>
      ) : (
        <div className="list">
          {consultas.map((c, i) => {
            const respVisiveis = c.respostas.filter((r) => !r.interna).length;
            const href = ehJuridico
              ? `/juridico/consultas/${c.id}`
              : `/consultas/${c.id}`;
            return (
              <Link
                key={c.id}
                href={href}
                className="list-row"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="list-row-num">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <div className="list-row-name">{c.titulo}</div>
                  <div className="muted" style={{ fontSize: "0.85rem" }}>
                    {fmt(c.criadaEm)} · {respVisiveis} resposta(s)
                  </div>
                </div>
                <div className="list-row-meta">{c.tema ?? "—"}</div>
                <span className={`badge ${STATUS_BADGE[c.status]}`}>
                  {c.status.replace("_", " ").toLowerCase()}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
