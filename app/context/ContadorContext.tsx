"use client";
import {createContext, useState, Dispatch, SetStateAction, useEffect} from "react";

type ContadorType = number | null;
type ContadorContextType = {
    contador: 0 | ContadorType;
    setContador: Dispatch<SetStateAction<ContadorType>>;
};

export const ContadorContext = createContext<ContadorContextType>({
    contador: 0,
    setContador: () => {
    }
});

export const ContadorProvider = ({
                                     children
                                 }: {
    children: React.ReactNode
}) => {
    const [contador, setContador] = useState<ContadorType>(null);

    useEffect(() => {
        const contadorSessionStotrage = localStorage.getItem("contador") ?? 0;
        if (contadorSessionStotrage!== null) {
            //console.log("contadorSessionStotrage", contadorSessionStotrage);
            setContador(contadorSessionStotrage ? parseInt(contadorSessionStotrage) : 0);
        }
        console.log("Contador atualizado:", contador);
    }, []);
    useEffect(() => {
        if(contador!== null) {
            localStorage.setItem("contador", contador.toString());
        }
    }, [contador]);

    return (
        <ContadorContext.Provider value={{contador, setContador}}>
            {children}
        </ContadorContext.Provider>
    );
}
