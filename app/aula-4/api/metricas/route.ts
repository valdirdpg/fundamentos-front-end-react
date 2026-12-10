import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verificarToken } from "@/app/lib/auth";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  if (!token) {
    return NextResponse.json({ erro: "Não autenticado" }, { status: 401 });
  }

  const usuario = await verificarToken(token);

  if (!usuario || usuario.role !== "admin") {
    return NextResponse.json(
      { erro: "Acesso negado: privilégios de administrador necessários" },
      { status: 403 }
    );
  }

  // Dados sensíveis retornados apenas para ADMIN
  const dadosDashboard = {
    faturamentoMensal: "R$ 148.500,00",
    usuariosAtivos: 1240,
    taxaConversao: "4.8%",
    ultimasTransacoes: [
      { id: "TX-901", cliente: "Empresa Alfa", valor: "R$ 12.000,00" },
      { id: "TX-902", cliente: "Instituto Beta", valor: "R$ 8.450,00" },
    ],
  };

  return NextResponse.json(dadosDashboard);
}