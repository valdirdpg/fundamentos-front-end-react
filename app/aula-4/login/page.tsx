"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@teste.com");
  const [senha, setSenha] = useState("123");
  const [erro, setErro] = useState("");
  const router = useRouter();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro("");

    const res = await fetch("/aula-4/api/auth/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    if (!res.ok) {
      const data = await res.json();
      setErro(data.erro || "Falha ao entrar");
      return;
    }

    router.push("/aula-4/dashboard");
    router.refresh();
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-slate-800">Acesso ao Sistema</h1>
        
        <div className="text-xs bg-slate-50 p-3 rounded border text-slate-600">
          <p><strong>Admin:</strong> admin@teste.com / 123</p>
          <p><strong>Comum:</strong> user@teste.com / 123</p>
        </div>

        {erro && <p className="text-sm text-red-600 bg-red-50 p-2 rounded">{erro}</p>}

        <div>
          <label className="block text-sm font-medium text-slate-700">E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full border rounded p-2 text-slate-900"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Senha</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="mt-1 w-full border rounded p-2 text-slate-900"
            required
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-medium">
          Entrar
        </button>
      </form>
    </main>
  );
}