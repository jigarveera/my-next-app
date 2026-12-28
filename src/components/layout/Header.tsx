"use client"

import LoginButton from "../ui/LoginButton"
import Logo from "../ui/Logo"
import Navbar from "../ui/Navbar"

const Header = () => {
    return (
        <header
        className="w-full justify-between flex py-6">
            <Logo />
            <Navbar />
            <LoginButton />
        </header>
    )
}

export default Header;