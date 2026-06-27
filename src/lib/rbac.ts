// RBAC — papéis, rótulos e mapa de acesso por rota.
// Espelha os perfis de usuário do DRS (Seção 2.3).

export type Papel =
  | "ADMIN"
  | "JURIDICO"
  | "ANALISTA"
  | "GESTOR"
  | "AUDITOR"
  | "CLIENTE";

export const PAPEL_LABEL: Record<Papel, string> = {
  ADMIN: "Administrador",
  JURIDICO: "Jurídico",
  ANALISTA: "Analista de Conformidade",
  GESTOR: "Gestor MA/SST",
  AUDITOR: "Auditor Interno",
  CLIENTE: "Cliente",
};

// Página inicial após login, por papel.
export const HOME_POR_PAPEL: Record<Papel, string> = {
  ADMIN: "/admin",
  JURIDICO: "/juridico",
  ANALISTA: "/dashboard",
  GESTOR: "/dashboard",
  AUDITOR: "/dashboard",
  CLIENTE: "/portal",
};

// Prefixo de rota -> papéis autorizados. A primeira correspondência vale.
export const ACESSO_ROTA: { prefixo: string; papeis: Papel[] }[] = [
  { prefixo: "/admin", papeis: ["ADMIN"] },
  { prefixo: "/juridico", papeis: ["ADMIN", "JURIDICO"] },
  { prefixo: "/portal", papeis: ["ADMIN", "CLIENTE", "ANALISTA", "GESTOR"] },
  {
    prefixo: "/dashboard",
    papeis: ["ADMIN", "JURIDICO", "ANALISTA", "GESTOR", "AUDITOR"],
  },
  {
    prefixo: "/consultas",
    papeis: ["ADMIN", "JURIDICO", "ANALISTA", "GESTOR", "AUDITOR", "CLIENTE"],
  },
];

export function podeAcessar(papel: Papel, pathname: string): boolean {
  const regra = ACESSO_ROTA.find((r) => pathname.startsWith(r.prefixo));
  if (!regra) return true; // rotas não listadas são liberadas para autenticados
  return regra.papeis.includes(papel);
}
