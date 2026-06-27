import { prisma } from "@/lib/db";
import { PAPEL_LABEL, type Papel } from "@/lib/rbac";

export default async function AdminPage() {
  const [usuarios, orgs] = await Promise.all([
    prisma.usuario.findMany({
      orderBy: { criadoEm: "asc" },
      include: { organizacao: { select: { razaoSocial: true } } },
    }),
    prisma.organizacao.count(),
  ]);

  return (
    <>
      <div className="page-header">
        <div className="section-num">§ ADM</div>
        <div>
          <div className="eyebrow">Administração</div>
          <h1 className="page-title">
            Usuários & <em>acessos</em>.
          </h1>
          <p className="page-lead">
            {usuarios.length} usuário(s) em {orgs} organização(ões). Controle de
            papéis (RBAC) conforme os perfis do DRS.
          </p>
        </div>
      </div>

      <div className="list">
        {usuarios.map((u, i) => (
          <div className="list-row" key={u.id}>
            <div className="list-row-num">{String(i + 1).padStart(2, "0")}</div>
            <div>
              <div className="list-row-name">{u.nome}</div>
              <div className="muted" style={{ fontSize: "0.85rem" }}>
                {u.email} · {u.organizacao?.razaoSocial ?? "—"}
              </div>
            </div>
            <div className="list-row-meta">{u.ativo ? "ativo" : "inativo"}</div>
            <span className="badge badge-accent">
              {PAPEL_LABEL[u.papel as Papel]}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
