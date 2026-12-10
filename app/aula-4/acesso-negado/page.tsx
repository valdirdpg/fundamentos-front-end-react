// app/aula-4/acesso-negado/page.tsx
import { sairAction } from "../actions/authActions";

export default function AcessoNegadoPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-100 p-4 text-center">
      <h1 className="text-3xl font-bold text-red-600">403 - Acesso Negado</h1>
      <p className="text-slate-600 mt-2 max-w-md">
        Você está autenticado, mas sua conta não possui permissão de{" "}
        <strong>Administrador</strong> para visualizar o Dashboard.
      </p>

      <form action={sairAction} className="mt-6">
        <button
          type="submit"
          className="bg-slate-800 text-white px-5 py-2.5 rounded hover:bg-slate-700 font-medium transition cursor-pointer"
        >
          Encerrar Sessão e Trocar de Conta
        </button>
      </form>
    </main>
  );
}