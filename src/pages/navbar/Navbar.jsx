import React from 'react';
import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router';
import { navLinks } from '../../constants/navLinks';

const Navbar = () => {
    const links = navLinks.map(({ label, to }) => (
        <li key={label}>
            <Link to={to} className="hover:text-green-500 transition">
                {label}
            </Link>
        </li>
    ));

    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 w-full bg-base-100 shadow-sm"
        >
            <div className="navbar max-w-6xl mx-auto px-6 py-5 pt-7 min-h-0 flex justify-between">
                <div className="flex items-center">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                        >
                            {links}
                        </ul>
                    </div>
                    <div>
                        <NavLink to="/home" className="text-2xl md:text-3xl lg:text-4xl font-bold inter">
                            <span className='text-green-600'>M</span>D.<span className='text-green-500'> R</span>OUSIN
                        </NavLink>
                    </div>
                </div>
                <div className="hidden lg:flex">
                    <ul className="flex gap-7">
                        {links}
                    </ul>
                </div>
            </div>
        </motion.header>
    );
};

export default Navbar;
