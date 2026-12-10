import {ContadorGlobal} from "../../components/ContadorGlobal";
import {ValorContadorGlobal} from "../../components/ValorContadorGlobal";

const Page = () => (
        <div className={'flex flex-col items-center justify-center gap-y-4'}>
            <h1 className={'text-2xl font-bold'}>Página do Nível 2</h1>

                <ContadorGlobal />
                <ValorContadorGlobal />




        </div>
    );


export default Page;