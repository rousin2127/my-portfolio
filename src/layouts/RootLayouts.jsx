import React from 'react';
import Navbar from '../pages/navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../pages/footer/Footer';
import ScrollToSection from '../utils/ScrollToSection';

export const RootLayouts = () => {
    return (
        <div className="w-full min-h-screen">
            <ScrollToSection />
            <Navbar />
            <main className="w-full">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default RootLayouts;
