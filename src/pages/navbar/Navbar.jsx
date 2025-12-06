import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    

    const links = <>
        <li className=''><a href='#Hero'>Home</a></li>
        <li><a href='#About' >About</a></li>
        <li><a href='#Skills'>Skills</a></li>
        <li><a href='#Education'>Education</a></li>
        <li><a href='#Projects'>Projects</a></li>
        
        
        
        <li><a href='#Contact'>Contact</a></li>

    </>
    return (
        <div className="navbar bg-base-100 shadow-sm py-5 pt-7 flex justify-between sticky top-0 z-50 ">
            <div className=" flex items-center  ">
                <div className="dropdown ">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <div>
                    <NavLink to='/' className=" text-2xl md:text-3xl lg:text-4xl font-bold inter"><span className='text-green-600'>M</span>D.<span className='text-green-500'> R</span>OUSIN</NavLink>
                </div>
            </div>
            <div className="hidden lg:flex">
                <ul className="flex  gap-7 ">
                    {links}
                </ul>
            </div>

        </div>
    );
};

export default Navbar;