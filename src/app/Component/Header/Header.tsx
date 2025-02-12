"use client";
import { basepath } from '@/app/common/constants';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

type HeaderProps = {
    background: string;
  };
 
  const Header: React.FC<HeaderProps> = ({ background }) => {
 
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleNav = () => setMenuOpen(!menuOpen);

    return (
        <>
            <nav className="bg-transparent text-white p-2 items-center w-full z-50 sticky top-0 " style={{backgroundColor:background}}>
                <div className="flex justify-between items-center">
                    <div>
                        <img
                            src={`${basepath}/MetaCognitivelogobg.png`}
                            className="w-28 md:w-36 cursor-pointer"
                            onClick={() => router.push('/')}
                            alt="Logo"
                        />
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={toggleNav}
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            className="text-3xl focus:outline-none"
                        >
                            {menuOpen ? '✕' : '☰'}
                        </button>
                    </div>

                    <div className="hidden md:flex gap-8">
                        <span
                            className="hover:cursor-pointer hover:text-lg hover:font-bold"
                            onClick={() => router.push('/')}
                        >
                            Home
                        </span>
                        <span
                            className="hover:cursor-pointer hover:text-lg hover:font-bold"
                            onClick={() => router.push('/About')}
                        >
                            Who We Are
                        </span>
                        <span
                            className="hover:cursor-pointer hover:text-lg hover:font-bold"
                            onClick={() => router.push('/Offers')}
                        >
                            What We Offer
                        </span>
                        <span
                            className="hover:cursor-pointer hover:text-lg hover:font-bold"
                            onClick={() => router.push('/ContactUs')}
                        >
                            Contact Us
                        </span>
                    </div>
                </div>
            </nav>

            <div
                className={`fixed top-0 left-0 h-full w-full bg-black z-40 text-white transition-all duration-500 transform ${
                    menuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex flex-col space-y-8 pt-24 text-start ml-10">
                    <span
                        className="text-2xl hover:text-gray-300"
                        onClick={() => {
                            setMenuOpen(false);
                            router.push('/');
                        }}
                    >
                        Home
                    </span>
                    <span
                        className="text-2xl hover:text-gray-300"
                        onClick={() => {
                            setMenuOpen(false);
                            router.push('/About');
                        }}
                    >
                        Who We Are
                    </span>
                    <span
                        className="text-2xl hover:text-gray-300"
                        onClick={() => {
                            setMenuOpen(false);
                            router.push('/Offers');
                        }}
                    >
                        What We Offer
                    </span>
                    <span
                        className="text-2xl hover:text-gray-300"
                        onClick={() => {
                            setMenuOpen(false);
                            router.push('/ContactUs');
                        }}
                    >
                        Contact Us
                    </span>
                </div>
            </div>
        </>
    );
}

export default Header;
