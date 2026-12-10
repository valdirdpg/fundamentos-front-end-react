"use client";

import {ContadorContext} from "./../context/ContadorContext";
import {FC, useState, useEffect, useContext} from "react";
import {ButtonBlue, ButtonRed, ButtonOrange} from "./Button";

export const ContadorGlobal: FC = () => {
    //const [contador, setContador] = useState(0);
    const {contador, setContador} = useContext(ContadorContext);
    const setZerar = () => setContador(0);
    useEffect(() => {
        console.log("Contador atualizado:", contador);
    }, [contador]);
    return (
        <div className={"gap-y-2"} >
            <h2 className={"text-2xl"}>Contador: {contador}</h2>
            {/* <input value={contador} onChange={(e) => setContador(e.target.value)} className={"border border-gray-600 rounded px-2 py-1"} /> */}
            <div className={"flex gap-x-4 gap-y-2 mt-4"}>
                <ButtonBlue incrementar={()=>{setContador((prev) => (prev ?? 0) + 1)}}>Incrementar</ButtonBlue>
                <ButtonRed decrementar={()=>{setContador((prev) => (prev ?? 0) - 1)}}>Decrementar</ButtonRed>
                <ButtonOrange limpar={setZerar}>Limpar</ButtonOrange>
            </div>
        </div>
    );

}

//export default ContadorGlobal;