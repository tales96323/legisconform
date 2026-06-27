import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { criarObrigacao } from "../../actions";

export default async function NovaObrigacaoPage() {
  const legislacoes = await prisma.legislacao.findMany({
    orderBy: { atualizadoEm: "desc" },
    select: { id: true, tipoNormativo: true, numero: true, ementa: true },
    take: 200,
  });

  async function salvar(formData: FormData) {
    "use server";
    await criarObrigacao(formData);
    redirect("/juridico/obrigacoes");
  }

  return (
    <>
      <div style={{ paddingTop: "2rem" }}>
        <Link href="/juridico/obrigacoes" className="eyebrow">
          ← Voltar às obrigações
        </Link>
      </div>
      <div className="page-header" style={{ paddingTop: "1rem" }}>
        <div className="section-num">§</div>
        <div>
          <div className="eyebrow">Nova obrigação</div>
          <h1 className="page-title">
            Traduzir uma <em>norma</em> em obrigação.
          </h1>
        </div>
      </div>

      {legislacoes.length === 0 ? (
        <div className="card card-warm">
          <p className="muted" style={{ margin: 0 }}>
            Não há normas na base ainda. Rode{" "}
            <span className="mono">npm run db:seed</span> ou o coletor para
            popular a legislação antes de criar obrigações.
          </p>
        </div>
      ) : (
        <form action={salvar} className="card" style={{ maxWidth: 760 }}>
          <div className="field">
            <label htmlFor="legislacaoId">Norma de origem</label>
            <select id="legislacaoId" name="legislacaoId" className="select" required>
              {legislacoes.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.tipoNormativo} {l.numero} — {l.ementa.slice(0, 70)}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="artigoDispositivo">Artigo / dispositivo</label>
            <input
              id="artigoDispositivo"
              name="artigoDispositivo"
              className="input"
              placeholder="Ex.: Art. 16"
            />
          </div>

          <div className="field">
            <label htmlFor="textoLegal">Texto legal (original)</label>
            <textarea id="textoLegal" name="textoLegal" className="textarea" required />
          </div>

          <div className="field">
            <label htmlFor="traducaoAcessivel">
              O que isso significa na prática (tradução acessível)
            </label>
            <textarea
              id="traducaoAcessivel"
              name="traducaoAcessivel"
              className="textarea"
              placeholder="Explique sem juridiquês o que a empresa precisa fazer…"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="roteiroImplementacao">Roteiro de implementação</label>
            <textarea
              id="roteiroImplementacao"
              name="roteiroImplementacao"
              className="textarea"
              placeholder="Passos numerados, um por linha…"
            />
          </div>

          <div className="field">
            <label htmlFor="evidenciasRecomendadas">
              Evidências recomendadas (uma por linha)
            </label>
            <textarea
              id="evidenciasRecomendadas"
              name="evidenciasRecomendadas"
              className="textarea"
              placeholder={"Laudo de análise\nLicença de operação\nRegistro de manutenção"}
            />
          </div>

          <div className="grid grid-2">
            <div className="field">
              <label htmlFor="periodicidade">Periodicidade</label>
              <select id="periodicidade" name="periodicidade" className="select">
                <option value="CONTINUA">Contínua</option>
                <option value="UNICA">Única</option>
                <option value="DIARIA">Diária</option>
                <option value="MENSAL">Mensal</option>
                <option value="TRIMESTRAL">Trimestral</option>
                <option value="SEMESTRAL">Semestral</option>
                <option value="ANUAL">Anual</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="criticidade">Criticidade</label>
              <select id="criticidade" name="criticidade" className="select" defaultValue="MEDIA">
                <option value="BAIXA">Baixa</option>
                <option value="MEDIA">Média</option>
                <option value="ALTA">Alta</option>
                <option value="CRITICA">Crítica</option>
              </select>
            </div>
          </div>

          <label className="row" style={{ gap: "0.4rem", margin: "0.5rem 0 1.25rem" }}>
            <input type="checkbox" name="publicada" /> Publicar imediatamente
            (visível ao cliente)
          </label>

          <button className="btn" type="submit">
            Salvar obrigação
          </button>
        </form>
      )}
    </>
  );
}
