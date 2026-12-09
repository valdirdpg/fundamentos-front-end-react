import {Contador} from "../../components/Contador";
const Page = () => {
    return (
        <div className={'flex flex-col items-center justify-center gap-y-4'}>
            <h1 className={'text-2xl font-bold'}>Página do Nível 1</h1>
            <Contador />

        </div>
    );
}

export default Page;