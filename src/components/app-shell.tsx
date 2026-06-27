import { redirect } from "next/navigation";
import { lerSessao } from "@/lib/auth";
import { PAPEL_LABEL, type Papel } from "@/lib/rbac";
import Topbar, { type NavItem } from "./topbar";

// Itens de navegação por papel.
const NAV_POR_PAPEL: Record<Papel, NavItem[]> = {
  ADMIN: [
    { href: "/dashboard", label: "Painel" },
    { href: "/juridico", label: "Jurídico" },
    { href: "/portal", label: "Portal Cliente" },
    { href: "/admin", label: "Admin" },
  ],
  JURIDICO: [
    { href: "/juridico", label: "Portal Jurídico" },
    { href: "/juridico/obrigacoes", label: "Obrigações" },
    { href: "/juridico/legislacao", label: "Legislação" },
  ],
  ANALISTA: [
    { href: "/dashboard", label: "Painel" },
    { href: "/consultas", label: "Consultas" },
    { href: "/portal", label: "Documentos" },
  ],
  GESTOR: [
    { href: "/dashboard", label: "Painel" },
    { href: "/consultas", label: "Consultas" },
  ],
  AUDITOR: [
    { href: "/dashboard", label: "Painel" },
    { href: "/consultas", label: "Consultas" },
  ],
  CLIENTE: [
    { href: "/portal", label: "Meus Documentos" },
    { href: "/consultas", label: "Minhas Consultas" },
  ],
};

export default async function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const sessao = await lerSessao();
  if (!sessao) redirect("/login");

  const nav = NAV_POR_PAPEL[sessao.papel] ?? [];

  return (
    <>
      <Topbar
        nav={nav}
        nome={sessao.nome}
        papelLabel={PAPEL_LABEL[sessao.papel]}
      />
      <main className="container" style={{ paddingBottom: "4rem" }}>
        {children}
      </main>
    </>
  );
}
