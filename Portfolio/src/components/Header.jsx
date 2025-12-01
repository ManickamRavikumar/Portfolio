import React from 'react'
import { Bars3Icon } from '@heroicons/react/24/solid'
import { useState } from 'react'

function Header() {
   const [toggleMenu, setToggleMenu]  = useState(false);
   
  return (
    <header className="flex justify-between px-5 py-2 bg-primary bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% ... ">
        <a className="font-bold text-black" href="#">Manickam.R</a>
        <nav className="hidden md:block">
            <ul className=" flex flex-row gap-10 font-medium text-white hover:cursor-pointer scroll-smooth">
                <li className='hover:text-red-500'><a href="/">Home</a></li>
                <li className='hover:text-red-500'><a href="/#about">About</a></li>
                <li className='hover:text-red-500'><a href="/#projects">Projects</a></li>
                <li className='hover:text-red-500'><a href="/#resume">Resume</a></li>
                <li className='hover:text-red-500'><a href="/#contact">Contact</a></li>
            </ul>
        </nav>
        {toggleMenu && <nav className="block md:hidden ">
            <ul onClick={() => setToggleMenu(!toggleMenu)} className="flex flex-col mobile-nav">
                <li><a href="#">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>}
        <button onClick={() => setToggleMenu(!toggleMenu)} className='block md:hidden'><Bars3Icon className='text-white h-5'/></button>
    </header>
  )
}

export default Header