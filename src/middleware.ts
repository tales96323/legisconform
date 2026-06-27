import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { podeAcessar, HOME_POR_PAPEL, type Papel } from "@/lib/rbac";
import { SESSION_COOKIE } from "@/lib/session-constants";

const PUBLICAS = ["/login", "/api/auth/login"];

async function lerPapel(token: string): Promise<{ papel: Papel } | null> {
  try {
    const secret = new TextEncoder().encode(process.env.AUTH_SECRET);
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    return { papel: payload.papel as Papel };
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (PUBLICAS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const sessao = token ? await lerPapel(token) : null;

  if (!sessao) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (!podeAcessar(sessao.papel, pathname)) {
    // Sem permissão: manda para a home do papel.
    const url = req.nextUrl.clone();
    url.pathname = HOME_POR_PAPEL[sessao.papel] ?? "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // Protege tudo, exceto estáticos e a raiz pública.
  matcher: [
    "/dashboard/:path*",
    "/juridico/:path*",
    "/portal/:path*",
    "/admin/:path*",
    "/consultas/:path*",
    "/api/((?!auth/login).)*",
  ],
};
