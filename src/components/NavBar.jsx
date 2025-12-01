import React, { useState } from 'react';

const NavBar = () => {
    const [open, setOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0 text-white font-bold text-xl">MyPortfolio</div>

                    <div className="hidden md:flex items-center space-x-6">
                        <a href="#home" className="text-gray-200 hover:text-white">Home</a>
                        <a href="#about" className="text-gray-200 hover:text-white">About</a>
                        <a href="#projects" className="text-gray-200 hover:text-white">Projects</a>
                        <a href="#contact" className="text-gray-200 hover:text-white">Contact</a>
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setOpen((v) => !v)}
                            aria-expanded={open}
                            aria-label="Toggle menu"
                            className="text-gray-200 hover:text-white focus:outline-none"
                        >
                            {open ? (
                                <span className="text-2xl">✕</span>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            
            <div className={`md:hidden transition-[max-height] duration-300 ease-in-out overflow-hidden ${open ? 'max-h-60' : 'max-h-0'}`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/60">
                    <a href="#home" className="block px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:text-white">Home</a>
                    <a href="#about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:text-white">About</a>
                    <a href="#projects" className="block px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:text-white">Projects</a>
                    <a href="#contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:text-white">Contact</a>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
