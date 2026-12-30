import React from "react";
import Logo from './Logo'
import Nav from './Nav'




function Header() {
    return (
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <Logo />
            <Nav />
        </header>
    )
}

export default Header