/*
import { Suspense } from 'react';
import MeuNome from '../../components/MeuNome';
import { ListTest } from '../../components/ListTest';
import { Imagem } from '../../components/Imagem';

// 1. Componente separado que faz o trabalho assíncrono
async function SaudacaoDinamica({ params }: { params: Promise<{ nome: string }> }) {
    const { nome } = await params;
    return <MeuNome nome={nome} idade={32} birthDate={new Date("1996/05/15")} />;
}

// 2. A Page em si não precisa mais ser async nem dar await direto
const Page = ({ params }: { params: Promise<{ nome: string }> }) => {
    return (
        <>
            <div>
                <Suspense fallback={<p>Carregando nome...</p>}>
                    <SaudacaoDinamica params={params} />
                </Suspense>
            </div>
            <div>
                <ListTest nome={'Valdir'} idade={32} profissao={'Programador'} />
            </div>
            <div>
                <p style={{ color: 'red', fontSize: '20px' }}>Essa é a imagem do Next.js</p>
                <Imagem />
            </div>
        </>
    );
};
* */

import MeuNome from '../../../components/MeuNome';
import { ListTest } from './../../../components/ListTest';
import { Imagem } from './../../../components/Imagem';
import Link from 'next/link';
import { Suspense } from "react";

type PageProps = {
    params: Promise<{
        nome: string;
    }>;
};

// Componente separado que lê o parâmetro dinâmico da URL
async function ConteudoNome({ params }: PageProps) {
    const { nome } = await params;

    return (
        <>
            <div>
                <MeuNome nome={nome} idade={32} birthDate="1996-05-15" />
            </div>
            <div className={'grid gap-4'}>
                <ListTest nome={'Valdir'} idade={32} profissao={'Programador'} />
            </div>
        </>
    );
}

// Página principal (renderiza a parte estática imediatamente e aguarda o ConteudoNome)
const Page = ({ params }: PageProps) => {
    return (
        <>
            <Suspense fallback={<p>Carregando nome...</p>}>
                <ConteudoNome params={params} />
            </Suspense>

            <div className={'grid gap-4'}>
                <p style={{ color: 'red', fontSize: '20px' }}>Essa é a imagem do Next.js</p>
                <Imagem />

                <Link
                    className={"bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"}
                    href={"/"}
                >
                    Voltar para a página anterior
                </Link>
            </div>
        </>
    );
};

export default Page;
