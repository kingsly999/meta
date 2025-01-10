"use client"
import { useRouter } from 'next/navigation';
import React from 'react';

type HeaderProps = {
    background: string;
  };
  
  const Header: React.FC<HeaderProps> = ({ background }) => {
      const router=useRouter()
    return (
        <nav className='text-white   flex flex-row p-2 items-center w-full z-50 sticky top-0 '  style={{backgroundColor:background}}>
            <div className='basis-1/2'>
            <img  src='/MetaCognitivelogobg.png' className='w-36 cursor-pointer' onClick={e=>{router.push('/')}}/>
            </div>
            <div className='basis-1/2 flex justify-around '>
                <span className='hover:cursor-pointer hover:text-lg hover:font-bold' onClick={e=>{router.push('/')}}>Home</span>
                <span className='hover:cursor-pointer hover:text-lg hover:font-bold' onClick={e=>{router.push('/pages/About')}}>Who We Are</span>
                <span className='hover:cursor-pointer hover:text-lg hover:font-bold' onClick={e=>{router.push('/pages/Courses')}}>What We Offer</span>
                <span className='hover:cursor-pointer hover:text-lg hover:font-bold' onClick={e=>{router.push('/pages/ContactUs')}}>Contact Us</span>

            </div>
        </nav>
    );
}

export default Header;