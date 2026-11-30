"use client";

import {ContadorContext} from "../context/ContadorContext";
import {useState, useEffect, useContext} from "react";
import {ButtonBlue, ButtonRed, ButtonOrange} from "./Button";

export const ValorContadorGlobal = () => {

    const {contador} = useContext(ContadorContext);

    return (
        <div className={"gap-y-2"} >
            <h2 className={"text-2xl"}>Contador: {contador}</h2>
        </div>
    );

}

//export default ContadorGlobal;