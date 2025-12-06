import React from 'react';
import Navbar from '../pages/navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../pages/footer/Footer';

export const RootLayouts = () => {
    return (
        <div className='max-w-6xl mx-auto'>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default RootLayouts;