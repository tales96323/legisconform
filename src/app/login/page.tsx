import { redirect } from "next/navigation";
import { lerSessao } from "@/lib/auth";
import { HOME_POR_PAPEL } from "@/lib/rbac";
import LoginForm from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const sessao = await lerSessao();
  if (sessao) redirect(HOME_POR_PAPEL[sessao.papel] ?? "/dashboard");
  const { next } = await searchParams;

  return (
    <div className="auth-shell">
      <aside className="auth-aside">
        <div>
          <div className="eyebrow" style={{ color: "var(--accent-bright)" }}>
            Volume 01 · Conformidade
          </div>
          <h1 style={{ marginTop: "1.5rem" }}>
            A plataforma de
            <br />
            <em>conformidade legal</em>
            <br />
            do mercado brasileiro.
          </h1>
        </div>
        <p style={{ opacity: 0.7, maxWidth: "42ch" }}>
          Identificação de obrigações aplicáveis, monitoramento contínuo da
          legislação e gestão de evidências — em uma única plataforma.
        </p>
      </aside>

      <main className="auth-main">
        <div className="auth-card">
          <div className="brand" style={{ fontSize: "1.5rem" }}>
            Legis<b>Conform</b>
          </div>
          <p className="muted" style={{ marginTop: "0.25rem", marginBottom: "1.75rem" }}>
            Acesse com sua conta.
          </p>
          <LoginForm next={next} />
        </div>
      </main>
    </div>
  );
}
