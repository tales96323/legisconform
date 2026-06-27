import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import type { Papel } from "./rbac";
import { SESSION_COOKIE as COOKIE, SESSION_ALG as ALG } from "./session-constants";

function secret(): Uint8Array {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) {
    throw new Error("AUTH_SECRET ausente ou muito curto (defina no .env).");
  }
  return new TextEncoder().encode(s);
}

export interface SessionPayload {
  sub: string; // id do usuário
  nome: string;
  email: string;
  papel: Papel;
  organizacaoId: string | null;
}

export async function hashSenha(senha: string): Promise<string> {
  return bcrypt.hash(senha, 12);
}

export async function verificarSenha(senha: string, hash: string): Promise<boolean> {
  return bcrypt.compare(senha, hash);
}

export async function criarSessao(payload: SessionPayload): Promise<void> {
  const token = await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());

  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destruirSessao(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}

/** Lê e valida a sessão a partir do cookie. Retorna null se inválida. */
export async function lerSessao(): Promise<SessionPayload | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  return verificarToken(token);
}

/** Verificação isolada (usada também pelo middleware, em runtime edge). */
export async function verificarToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: [ALG] });
    return {
      sub: String(payload.sub),
      nome: String(payload.nome),
      email: String(payload.email),
      papel: payload.papel as Papel,
      organizacaoId: (payload.organizacaoId as string | null) ?? null,
    };
  } catch {
    return null;
  }
}
