import {FC} from "react";
//import {map} from "lodash";
const listTest = [
    "Valdir",
    "Joao",
    "Maria",
    "Jose",
    "Cristina"
]
type testeLista = {nome: string; idade: number; profissao: string;};
export const ListTest: FC<testeLista> = ({nome,idade,profissao}) => {
    const people = listTest.map((person,i) => <li key={`person-${i}`}>{person}</li>);
    return (
        <>
            <div className={"list-test"}>
                <ul className={"list-disc pl-10"}>
                    <li>{nome}</li>
                    <li>{idade}</li>
                    <li>{profissao}</li>
                </ul>
            </div>
            <div>
                <ul className={"list-disc pl-10"}>
                    {people}
                </ul>
            </div>
        </>

    )
}