import React from 'react';

const Navbar = ({ cartCount, onCartClick }) => {
    return (
        <div className="navbar bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex-none">
                    <a className="text-2xl font-bold bg-linear-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent cursor-pointer">
                        DigiTools
                    </a>
                </div>

                {/* Center Nav Links */}
                <div className="hidden md:flex gap-8">
                    <a href="#products" className="text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors">Products</a>
                    <a href="#features" className="text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors">Features</a>
                    <a href="#pricing" className="text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors">Pricing</a>
                    <a href="#steps" className="text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors">Testimonials</a>
                    <a href="#faq" className="text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors">FAQ</a>
                </div>

                {/* Right Side: Cart + Login + Get Started */}
                <div className="flex items-center gap-4">
                    {/* Cart Icon */}
                    <div className="relative cursor-pointer hover:opacity-80 transition-opacity" onClick={onCartClick}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                        </svg>
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </div>

                    {/* Login */}
                    <a href="#" className="text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors hidden sm:block">
                        Login
                    </a>

                    {/* Get Started Button */}
                    <button className="btn btn-sm bg-linear-to-r from-purple-600 to-purple-700 text-white border-none rounded-full px-5 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 text-xs font-semibold">
                        Get Started
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
