"use client";
import {createContext, useState,Dispatch, SetStateAction} from "react";

type ContadorContextType = {
    contador: number;
    setContador: Dispatch<SetStateAction<number>>;
};

export const ContadorContext = createContext<ContadorContextType>({
    contador: 0,
    setContador: (value: number) => {}
});

export const ContadorProvider = ({children}: {children: React.ReactNode}) => {
    const [contador, setContador] = useState(0);

    return (
        <ContadorContext.Provider value={{contador, setContador}}>
            {children}
        </ContadorContext.Provider>
    );
}
