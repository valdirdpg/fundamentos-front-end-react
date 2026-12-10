import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4 space-y-4">
      <h1 className="text-3xl font-bold text-slate-800">Laboratório Next.js: AuthN & AuthZ</h1>
      <div className="flex gap-4">
        <Link href="/aula-4/login" className="bg-blue-600 text-white px-4 py-2 rounded">
          Ir para Login
        </Link>
        <Link href="/aula-4/dashboard" className="bg-slate-800 text-white px-4 py-2 rounded">
          Tentar Acessar Dashboard
        </Link>
      </div>
    </main>
  );
}