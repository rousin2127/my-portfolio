import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { Facebook, Github, Linkedin, Mail, Phone } from "lucide-react";
import { navLinks } from "../../constants/navLinks";

const Footer = () => {
    const quickLinks = navLinks.filter((link) =>
        ["Home", "Projects", "Skills", "Contact"].includes(link.label)
    );

    return (
        <motion.footer
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full bg-gray-900 text-gray-300 mt-20 inter"
        >
            <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

                <div>
                    <h2 className="text-2xl font-bold text-white mb-3">
                        MD.ROUSIN<span className="text-green-500"></span>
                    </h2>
                    <p className="text-gray-400">
                        A passionate full-stack developer crafting clean UI & powerful web solutions.
                    </p>

                    <div className="flex gap-4 mt-5">
                        <a href="#" className="hover:text-green-500 transition" aria-label="Facebook">
                            <Facebook size={22} />
                        </a>
                        <a href="https://github.com/rousin2127" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition" aria-label="GitHub">
                            <Github size={22} />
                        </a>
                        <a href="https://www.linkedin.com/in/rousin/" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition" aria-label="LinkedIn">
                            <Linkedin size={22} />
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-3">
                        {quickLinks.map(({ label, to }) => (
                            <li key={label}>
                                <Link to={to} className="hover:text-green-500">
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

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

            <div className="border-t border-gray-700">
                <p className="max-w-6xl mx-auto px-6 py-5 text-center text-gray-400 text-sm">
                    © {new Date().getFullYear()} MD. ROUSIN — All Rights Reserved.
                </p>
            </div>
        </motion.footer>
    );
};

export default Footer;
