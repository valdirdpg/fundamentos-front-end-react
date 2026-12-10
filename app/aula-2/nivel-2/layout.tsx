import {ContadorProvider} from "../../context/ContadorContext";
export default function Layout({children}: LayoutProps<"/">) {
    return (
        <ContadorProvider>
            {children}
        </ContadorProvider>
    );
}
