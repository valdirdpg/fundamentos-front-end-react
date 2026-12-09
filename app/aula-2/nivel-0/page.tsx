import Link from 'next/link';

const Page = () => {
    return (
        <div>
            <Link className={"bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"}
                  href={"/aula-2/nivel-0/Valdir"}>
                Voltar para a página anterior</Link>
        </div>
    );
}

export default Page;