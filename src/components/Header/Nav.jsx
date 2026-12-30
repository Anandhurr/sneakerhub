"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Nav() {
    const pathname = usePathname();
    const linkClasses = "rounded-full px-4 py-2 text-sm font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300";

    return (
        <nav
            className="flex items-center gap-1 rounded-full border border-white/10 bg-[#171223]/80 p-1.5 shadow-lg shadow-black/20 backdrop-blur-md"
            aria-label="Main navigation"
        >
            <Link
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
                className={`${linkClasses} ${
                    pathname === "/"
                        ? "bg-violet-500 text-white shadow-md shadow-violet-950/30"
                        : "text-violet-100/80 hover:bg-white/10 hover:text-white"
                }`}
            >
                Home
            </Link>
            <Link
                href="/dashboard"
                aria-current={pathname === "/dashboard" ? "page" : undefined}
                className={`${linkClasses} ${
                    pathname === "/dashboard"
                        ? "bg-violet-500 text-white shadow-md shadow-violet-950/30"
                        : "text-violet-100/80 hover:bg-white/10 hover:text-white"
                }`}
            >
                Dashboard
            </Link>
            <Link
                href="/login_app"
                aria-current={pathname === "/login_app" ? "page" : undefined}
                className={`${linkClasses} ${
                    pathname === "/login_app"
                        ? "bg-violet-500 text-white shadow-md shadow-violet-950/30"
                        : "text-violet-100/80 hover:bg-white/10 hover:text-white"
                }`}
            >
                Login
            </Link>
            <Link
                href="/register_app"
                aria-current={pathname === "/register_app" ? "page" : undefined}
                className={`${linkClasses} font-semibold ${
                    pathname === "/register_app"
                        ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-950/40"
                        : "bg-white/5 text-violet-100/80 hover:bg-violet-500 hover:text-white"
                }`}
            >
                Register
            </Link>
        </nav>
    );
}

export default Nav;