import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { verificarSenha, criarSessao } from "@/lib/auth";
import { HOME_POR_PAPEL, type Papel } from "@/lib/rbac";

const schema = z.object({
  email: z.string().email(),
  senha: z.string().min(1),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  const { email, senha } = parsed.data;
  const usuario = await prisma.usuario.findUnique({
    where: { email: email.toLowerCase().trim() },
  });

  // Mensagem genérica para não revelar existência de conta.
  const credenciaisInvalidas = NextResponse.json(
    { erro: "E-mail ou senha incorretos." },
    { status: 401 }
  );

  if (!usuario || !usuario.ativo) return credenciaisInvalidas;

  const ok = await verificarSenha(senha, usuario.senhaHash);
  if (!ok) return credenciaisInvalidas;

  await criarSessao({
    sub: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    papel: usuario.papel as Papel,
    organizacaoId: usuario.organizacaoId,
  });

  await prisma.usuario.update({
    where: { id: usuario.id },
    data: { ultimoAcesso: new Date() },
  });

  return NextResponse.json({
    ok: true,
    redirect: HOME_POR_PAPEL[usuario.papel as Papel] ?? "/dashboard",
  });
}
