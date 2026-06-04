import React, { useContext } from "react";
import { Search } from "lucide-react";
import { NavLink, useNavigate } from "react-router";
import { Auth } from "../context/AuthContext";

const Navbar = () => {

    let { loggedUser,setLoggedUser } = useContext(Auth)


    return (
        <nav className="bg-[#020B2D] border-b border-gray-800 px-10 py-3 flex items-center justify-between">

            {/* Logo */}
            <div className="flex items-center">
                <div className="flex items-center bg-linear-to-r from-orange-500 to-pink-500 rounded-full px-4 py-1.5 shadow-lg shadow-pink-500/20">

                    <div className="w-10 h-10 rounded-full bg-[#3B1D1A] flex items-center justify-center text-white font-bold text-lg">
                        CV
                    </div>

                    <h1 className="ml-3 text-white text-xl font-bold tracking-[4px]">
                        CINEVIEW
                    </h1>

                </div>
            </div>

            {/* Center Menu */}
            <div className="hidden md:flex items-center gap-12 text-gray-300 font-medium">

                <button >Home</button>

                <button >Favourites</button>

                <button >Profile</button>

            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">

                {
                    loggedUser ? <>
                        <button onClick={() => {
                            setLoggedUser(null);
                            localStorage.removeItem("log user");
                        }} className="px-5 py-2 rounded-full border border-orange-500 text-orange-300 font-medium hover:bg-orange-500/10 transition">logout</button></> :
                        <>
                            {/* Search */}
                            <button className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-pink-400 hover:bg-white/5 transition">
                                <Search size={18} />
                            </button>

                            {/* Sign In */}
                            <button className="px-5 py-2 rounded-full border border-orange-500 text-orange-300 font-medium hover:bg-orange-500/10 transition">
                                Sign in
                            </button>

                            {/* Get Started */}
                            <button className="px-6 py-2 rounded-full bg-linear-to-r from-orange-500 to-red-500 text-white font-semibold hover:opacity-90 transition">
                                Get started
                            </button></>
                }
            </div>

        </nav>
    );
};

export default Navbar;