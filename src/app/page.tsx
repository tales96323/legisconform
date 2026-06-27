import { redirect } from "next/navigation";
import { lerSessao } from "@/lib/auth";
import { HOME_POR_PAPEL } from "@/lib/rbac";

export default async function Home() {
  const sessao = await lerSessao();
  if (!sessao) redirect("/login");
  redirect(HOME_POR_PAPEL[sessao.papel] ?? "/dashboard");
}
