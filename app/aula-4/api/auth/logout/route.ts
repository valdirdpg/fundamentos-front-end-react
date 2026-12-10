import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ mensagem: "Sessão encerrada" });
  response.cookies.delete("session_token");
  return response;
}