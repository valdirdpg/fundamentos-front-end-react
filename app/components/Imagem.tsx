import Image from "next/image";

export const Imagem = () => {
    return (
        <div className="flex flex-col flex-1  justify-center bg-zinc-50 font-sans dark:bg-black">
            <Image
                className="dark:invert h-5 w-[150px]"
                src="/next.svg"
                alt="Next.js logo"
                width={100}
                height={20}
                priority
            />
            <Image
                className="dark:invert h-5 w-[150px]"
                src="/globe.svg"
                alt="globe logo"
                width={100}
                height={20}
                priority
            />

        </div>

    );
}