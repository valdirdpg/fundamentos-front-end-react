import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verificarToken } from "./app/lib/auth"; // Confira se o path aponta para sua pasta lib

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("session_token")?.value;

  // Se não houver token, redireciona para login
  if (!token) {
    return NextResponse.redirect(new URL("/aula-4/login", request.url));
  }

  const usuario = await verificarToken(token);

  // Token inválido ou expirado
  if (!usuario) {
    return NextResponse.redirect(new URL("/aula-4/login", request.url));
  }

  // Usuário autenticado, mas sem permissão de admin
  if (request.nextUrl.pathname.startsWith("/aula-4/dashboard") && usuario.role !== "admin") {
    return NextResponse.redirect(new URL("/aula-4/acesso-negado", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/aula-4/dashboard/:path*"],
};