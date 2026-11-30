"use client";

import { FC } from 'react';

type MeuNomeProps = {
    nome: string;
    idade: number;
    birthDate: string;
};

const MeuNome: FC<MeuNomeProps> = (props) => {
    // Formata a data com segurança (evita diferença de fuso horário usando T00:00:00)
    const dataFormatada = new Date(`${props.birthDate}T00:00:00`).toLocaleDateString('pt-BR');

    return (
        <div>
            <div>Meu nome é {props.nome}</div>
            <div>e minha idade é {props.idade}</div>
            <div>pois nasci em {dataFormatada}.</div>
        </div>
    );
};

export default MeuNome;
