import Link from "next/link";
import Image from "next/image";

function Logo() {
    return (
        <Link
            className="group inline-flex items-center gap-2 text-white"
            href="/"
            aria-label="Sole Studio home"
        >
            <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-600 ring-1 ring-white/15 transition duration-200 group-hover:scale-105">
                <Image
                    src="/images/sneaker.png"
                    alt=""
                    width={60}
                    height={40}
                    className="h-full w-full object-cover drop-shadow-lg"
                />
            </span>
            <span className="text-lg font-extrabold tracking-[0.12em] transition group-hover:text-violet-200">
                SNEAKER <span className="text-violet-400">HUB</span>
            </span>
        </Link>
    );
}

export default Logo;