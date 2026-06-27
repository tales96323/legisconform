import Link from "next/link";
import { prisma } from "@/lib/db";
import { criarConsulta } from "../actions";

export default async function NovaConsultaPage() {
  const obrigacoes = await prisma.obrigacao.findMany({
    where: { publicada: true },
    orderBy: { atualizadoEm: "desc" },
    include: { legislacao: { select: { tipoNormativo: true, numero: true } } },
    take: 100,
  });

  return (
    <>
      <div style={{ paddingTop: "2rem" }}>
        <Link href="/consultas" className="eyebrow">
          ← Voltar
        </Link>
      </div>
      <div className="page-header" style={{ paddingTop: "1rem" }}>
        <div className="section-num">§</div>
        <div>
          <div className="eyebrow">Nova consulta jurídica</div>
          <h1 className="page-title">
            Qual é a sua <em>dúvida</em>?
          </h1>
        </div>
      </div>

      <form action={criarConsulta} className="card" style={{ maxWidth: 720 }}>
        <div className="field">
          <label htmlFor="titulo">Título</label>
          <input id="titulo" name="titulo" className="input" required />
        </div>
        <div className="field">
          <label htmlFor="pergunta">Descreva sua dúvida</label>
          <textarea id="pergunta" name="pergunta" className="textarea" required />
        </div>
        <div className="grid grid-2">
          <div className="field">
            <label htmlFor="tema">Tema</label>
            <select id="tema" name="tema" className="select">
              <option value="">—</option>
              <option>Meio Ambiente</option>
              <option>SST</option>
              <option>Qualidade</option>
              <option>Trabalhista</option>
              <option>LGPD</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="criticidade">Urgência</label>
            <select id="criticidade" name="criticidade" className="select" defaultValue="MEDIA">
              <option value="BAIXA">Baixa</option>
              <option value="MEDIA">Média</option>
              <option value="ALTA">Alta</option>
              <option value="CRITICA">Crítica</option>
            </select>
          </div>
        </div>
        {obrigacoes.length > 0 && (
          <div className="field">
            <label htmlFor="obrigacaoId">Relacionada a uma obrigação (opcional)</label>
            <select id="obrigacaoId" name="obrigacaoId" className="select">
              <option value="">— Nenhuma</option>
              {obrigacoes.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.legislacao.tipoNormativo} {o.legislacao.numero}
                  {o.artigoDispositivo ? ` · ${o.artigoDispositivo}` : ""}
                </option>
              ))}
            </select>
          </div>
        )}
        <button className="btn" type="submit" style={{ marginTop: "0.5rem" }}>
          Enviar ao jurídico
        </button>
      </form>
    </>
  );
}
