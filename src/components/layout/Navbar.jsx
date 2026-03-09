import { useState } from "react";
import { Link } from "react-router-dom";
import CoinLogo from "../../assets/coinbaseLogo.svg"
//uu
function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="w-full border-b border-gray-200 px-4 sm:px-6 lg:px-16 xl:px-40 py-4 relative">
            <div className="flex items-center gap-4 lg:gap-10">
                <Link to="/"><img src={CoinLogo} alt="coinbase logo" className="w-[36px] lg:w-[50px]"/></Link>
                
                {/* Desktop nav links */}
                <div className="hidden lg:flex gap-6 xl:gap-12 text-base xl:text-xl font-medium">
                    <a href="#">Cryptocurrencies</a>
                    <a href="#">Individuals</a>
                    <a href="#">Businesses</a>
                    <a href="#">Institutions</a>
                    <a href="#">Developers</a>
                    <a href="#">Company</a>
                </div>

                <div className="flex items-center gap-1.5 ml-auto">
                    <Link to="/signIn" className="bg-gray-100 text-black px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base"> 
                        Sign In
                    </Link>

                    <Link to="/signUp" className="bg-blue-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-medium"> 
                        Sign Up
                    </Link>

                    {/* Mobile hamburger */}
                    <button
                        className="lg:hidden ml-1 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100"
                        onClick={() => setMenuOpen(v => !v)}
                    >
                        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            {menuOpen
                                ? <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6"/>
                                : <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16"/>}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="lg:hidden absolute left-0 top-full w-full bg-white border-b border-gray-200 shadow-lg z-50 px-4 py-4 flex flex-col gap-3 text-base font-medium">
                    <a href="#" className="py-2 hover:text-blue-600">Cryptocurrencies</a>
                    <a href="#" className="py-2 hover:text-blue-600">Individuals</a>
                    <a href="#" className="py-2 hover:text-blue-600">Businesses</a>
                    <a href="#" className="py-2 hover:text-blue-600">Institutions</a>
                    <a href="#" className="py-2 hover:text-blue-600">Developers</a>
                    <a href="#" className="py-2 hover:text-blue-600">Company</a>
                </div>
            )}
        </nav>
    )
}


export default Navbar;