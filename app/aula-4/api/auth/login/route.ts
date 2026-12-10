import { NextResponse } from "next/server";
import { criarToken, UserPayload } from "@/app/lib/auth";

// Simulação de usuários cadastrados
const USUARIOS_MOCK: (UserPayload & { senha: string })[] = [
  { id: "1", nome: "Gestor Admin", email: "admin@teste.com", senha: "123", role: "admin" },
  { id: "2", nome: "Usuário Comum", email: "user@teste.com", senha: "123", role: "user" },
];

export async function POST(request: Request) {
  const { email, senha } = await request.json();

  const usuario = USUARIOS_MOCK.find(
    (u) => u.email === email && u.senha === senha
  );

  if (!usuario) {
    return NextResponse.json(
      { erro: "Credenciais inválidas" },
      { status: 401 }
    );
  }

  const token = await criarToken({
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    role: usuario.role,
  });

  const response = NextResponse.json({
    mensagem: "Autenticado com sucesso",
    role: usuario.role,
  });

  response.cookies.set("session_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 2, // 2 horas
  });

  return response;
}