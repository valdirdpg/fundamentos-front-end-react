import Link from "next/link";

export default function Home() {
    return (
        <div
            className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
            <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
                <h1 className="text-2xl font-bold">Menu de Aulas</h1>

                <ol className="list-inside list-decimal text-sm/6 text-center sm:text-left font-mono space-y-2">
                    <li>
                        <Link className="underline hover:text-blue-500" href="/aula-2/nivel-0">
                            Aula 2 - Nível 0
                        </Link>
                    </li>
                    <li>
                        <Link className="underline hover:text-blue-500" href="/aula-2/nivel-1">
                            Aula 2 - Nível 1
                        </Link>
                    </li>
                    <li>
                        <Link className="underline hover:text-blue-500" href="/aula-2/nivel-2">
                            Aula 2 - Nível 2
                        </Link>
                    </li>
                    <li>
                        <Link className="underline hover:text-blue-500" href="/aula-3/nivel-3/server-side">
                            Aula 3 - Lado Servidor (Server-Side)
                        </Link>
                    </li>
                    <li>
                        <Link className="underline hover:text-blue-500" href="/aula-3/nivel-3/client-side">
                            Aula 3 - Lado Cliente (Client-Side)
                        </Link>
                    </li>
                    <li>
                        <Link className="underline hover:text-blue-500" href="/aula-3/nivel-3/community-libraries">
                            Aula 3 - Bibliotecas da Comunidade (Community Libraries)
                        </Link>
                    </li>
                    <li>
                        <Link className="underline hover:text-blue-500" href="/aula-4">
                            Aula 4 - Autenticação e Permissão (AuthN & AuthZ)
                        </Link>
                    </li>
                </ol>
            </main>

            <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center text-sm text-gray-500">
                <p>Fundamentos de Front-End com React - 2026</p>
                <span>Projeto Next.js</span>
            </footer>
        </div>
    );
}