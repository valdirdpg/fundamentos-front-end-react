// app/aula-4/dashboard/page.tsx
import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verificarToken } from "@/app/lib/auth";

interface Metricas {
  faturamentoMensal: string;
  usuariosAtivos: number;
  taxaConversao: string;
  ultimasTransacoes: { id: string; cliente: string; valor: string }[];
}

// Server Action para encerrar a sessão
async function sairAction() {
  "use server";

  const cookieStore = await cookies();
  cookieStore.delete("session_token");

  redirect("/aula-4/login");
}

async function getMetricas(token: string): Promise<Metricas | null> {
  const res = await fetch("http://localhost:3000/aula-4/api/metricas", {
    headers: {
      Cookie: `session_token=${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

async function ConteudoProtegido() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  if (!token) redirect("/aula-4/login");

  const usuario = await verificarToken(token);
  if (!usuario || usuario.role !== "admin") redirect("/aula-4/acesso-negado");

  const dados = await getMetricas(token);

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center bg-white p-6 rounded-lg shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Dashboard Administrativo
          </h1>
          <p className="text-sm text-slate-500">
            Bem-vindo, <strong>{usuario.nome}</strong> ({usuario.role})
          </p>
        </div>

        {/* Botão de Logout via Server Action */}
        <form action={sairAction}>
          <button
            type="submit"
            className="bg-red-600 text-white text-sm font-medium px-4 py-2 rounded hover:bg-red-700 transition cursor-pointer"
          >
            Sair (Logout)
          </button>
        </form>
      </header>

      {dados ? (
        <>
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-600">
              <p className="text-sm text-slate-500">Faturamento Mensal</p>
              <p className="text-2xl font-bold text-slate-800">
                {dados.faturamentoMensal}
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-emerald-600">
              <p className="text-sm text-slate-500">Usuários Ativos</p>
              <p className="text-2xl font-bold text-slate-800">
                {dados.usuariosAtivos}
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-600">
              <p className="text-sm text-slate-500">Taxa de Conversão</p>
              <p className="text-2xl font-bold text-slate-800">
                {dados.taxaConversao}
              </p>
            </div>
          </section>

          <section className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              Últimas Transações
            </h2>
            <ul className="divide-y divide-slate-200">
              {dados.ultimasTransacoes.map((tx) => (
                <li
                  key={tx.id}
                  className="py-3 flex justify-between items-center text-sm"
                >
                  <span className="font-medium text-slate-700">
                    {tx.id} - {tx.cliente}
                  </span>
                  <span className="text-emerald-700 font-semibold">
                    {tx.valor}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          Erro ao carregar métricas da API protegida.
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <Suspense
          fallback={
            <div className="bg-white p-8 rounded-lg shadow-sm text-slate-500 animate-pulse">
              Verificando credenciais de administrador e carregando métricas...
            </div>
          }
        >
          <ConteudoProtegido />
        </Suspense>
      </div>
    </main>
  );
}