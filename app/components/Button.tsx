"use client";

import {FC, MouseEventHandler, ReactNode} from "react";

interface ButtonProps {
    children: ReactNode;
    incrementar?: MouseEventHandler<HTMLButtonElement>;
    decrementar?: MouseEventHandler<HTMLButtonElement>;
    limpar?: MouseEventHandler<HTMLButtonElement>;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    className?: string;
}

export const ButtonBlue: FC<ButtonProps> = ({children, incrementar, className}) => {
    return (
        <button onClick={incrementar} className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer ${className}`}>
            {children}
        </button>
    );
};

export const ButtonOrange: FC<ButtonProps> = ({children, limpar, className}) => {
    return (
        <button onClick={limpar} className={`bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded cursor-pointer ${className}`}>
            {children}
        </button>
    );
};

export const ButtonRed: FC<ButtonProps> = ({children, decrementar, className}) => {
    return (
        <button onClick={decrementar} className={`bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded cursor-pointer ${className}`}>
            {children}
        </button>
    );
};