import React from 'react'
import WebsiteLogo from '../assets/WebsiteLogo.png'
import { useNavigate } from 'react-router-dom'

function Header() {
    const navigate = useNavigate();

    return (
        <div className="w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto flex items-center px-6 py-3 gap-6">

                <img
                    src={WebsiteLogo}
                    alt="Website Logo"
                    className="h-8 cursor-pointer"
                    onClick={() => navigate('/')}
                />

                <div className="flex gap-6 ml-auto">
                    <button
                        className="text-gray-700 font-medium hover:text-red-400 transition"
                        onClick={() => navigate('/')}
                    >
                        Home
                    </button>

                    <button
                        className="text-gray-700 font-medium hover:text-red-400 transition"
                        onClick={() => navigate('/signup')}
                    >
                        Sign Up
                    </button>

                    <button
                        className="text-gray-700 font-medium hover:text-red-400 transition"
                        onClick={() => navigate('/login')}
                    >
                        Login
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Header