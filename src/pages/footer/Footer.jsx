import React from "react";
import { Facebook, Github, Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-20 inter">
            <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

                {/* BRAND */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-3">
                        MD.ROUSIN<span className="text-green-500"></span>
                    </h2>
                    <p className="text-gray-400">
                        A passionate full-stack developer crafting clean UI & powerful web solutions.
                    </p>

                    {/* Social Icons */}
                    <div className="flex gap-4 mt-5">
                        <a href="#" className="hover:text-green-500 transition">
                            <Facebook size={22} />
                        </a>
                        <a href="#" className="hover:text-green-500 transition">
                            <Github size={22} />
                        </a>
                        <a href="#" className="hover:text-green-500 transition">
                            <Linkedin size={22} />
                        </a>
                    </div>
                </div>

                {/* QUICK LINKS */}
                <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-3">
                        <li>
                            <a href="#Navbar" className="hover:text-green-500">Home</a>
                        </li>
                        <li>
                            <a href="#Projects" className="hover:text-green-500">Projects</a>
                        </li>
                        <li>
                            <a href="#Skills" className="hover:text-green-500">Skills</a>
                        </li>
                        <li>
                            <a href="#Contact" className="hover:text-green-500">Contact</a>
                        </li>
                    </ul>
                </div>

                {/* CONTACT INFO */}
                <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Contact Info</h3>

                    <div className="flex items-center gap-3 mb-3">
                        <Phone className="text-green-500" size={20} />
                        <p>+8801679388781</p>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                        <Mail className="text-green-500" size={20} />
                        <p>rousinmd@gmail.com</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <svg
                            className="text-green-500"
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeWidth="2"
                                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                            />
                        </svg>
                        <p>Dhaka, Bangladesh</p>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 py-5 text-center text-gray-400 text-sm">
                © {new Date().getFullYear()} MD. ROUSIN — All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
