import React from 'react';
import { motion } from 'framer-motion';
import HeroImg from '../../../assets/rou.png';
import { BsLinkedin } from 'react-icons/bs';
import { MdOutgoingMail } from 'react-icons/md';
import { FaGithub } from 'react-icons/fa';
import { BiLogoGmail } from 'react-icons/bi';
import { Link } from 'react-router';

const Hero = () => {
    return (
        <div id='Hero' className=" text-white inter flex flex-col-reverse lg:flex-row items-center justify-between  gap-16 lg:py-20 px-10 ">

            {/* LEFT TEXT */}
            <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl"
            >
                <p className="text-gray-400 tracking-widest mb-4">
                    WEB DEVELOPER
                </p>

                <h1 className="lg:text-3xl text-xl font-bold leading-tight">
                    Hello I’m <br />
                    <span className='lg:text-4xl text-2xl'>MD. <span className='text-green-400'>ROUSIN</span></span>
                </h1>

                <p className="text-gray-400 mt-6 leading-relaxed">
                    Building scalable, high-performance web solutions with clean architecture and modern technologies.
                </p>

                <div className="flex items-center gap-4 mt-10">
                    <a
                        href="/cv.pdf"
                        download
                        className="border-2 border-green-400 px-6 lg:py-3 rounded-full text-green-500 hover:bg-green-400 hover:text-white transition"
                    >
                        DOWNLOAD CV ⬇
                    </a>

                    <div className="flex gap-4   text-3xl ">
                        <Link to={'https://github.com/rousin2127'} target="_blank">
                        <FaGithub  className='' />
                        </Link>
                        <Link to={'https://www.linkedin.com/in/rousin/'} target="_blank">
                        <BsLinkedin className='bg-white text-green-500 rounded' />
                        </Link>
                        <a href='mailto:rousinmd@gmail.com' target='"_blank'>
                        <BiLogoGmail />
                        </a>
                        
                        
                        
                        <i className="ri-linkedin-line"></i>
                        <i className="ri-youtube-line"></i>
                        <i className="ri-twitter-line"></i>
                    </div>
                </div>
            </motion.div>

            {/* RIGHT IMAGE + ROTATING CIRCLE */}
            {/* RIGHT IMAGE + ROTATING CIRCLE */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2, duration: 0.4, ease: "easeIn" }}
                className="relative w-[350px] h-[350px] flex items-center justify-center"
            >
                {/* SVG BEHIND IMG */}
                <motion.svg
                    className="absolute lg:h-[357px] lg:w-[357px] h-[290px] w-[290px] z-0"
                    fill="transparent"
                    viewBox="0 0 506 506"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <motion.circle
                        cx="253"
                        cy="253"
                        r="250"
                        stroke="#00ff99"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ strokeDasharray: "24 10 0 0" }}
                        animate={{
                            strokeDasharray: [
                                "15 120 25 25",
                                "16 25 92 72",
                                "4 250 22 22",
                            ],
                            rotate: [120, 360],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            repeatType: "reverse",
                        }}
                    ></motion.circle>
                </motion.svg>

                {/* IMAGE ON TOP */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.4, duration: 0.4, ease: "easeOut" }}
                    className="z-10"
                >
                    <img
                        src={HeroImg}
                        alt="hero"
                        className="lg:h-[340px] lg:w-[340px] h-[280px] w-[280px] rounded-full object-cover"
                    />
                </motion.div>
            </motion.div>

        </div>
    );
};

export default Hero;
