import React from "react";
import { motion } from "framer-motion";
import Eimg from "../../assets/d.jpg";

const Education = () => {
    return (
        <div id="Education" className="max-w-6xl mx-auto py-6 px-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <img
                    src={Eimg}
                    alt="Education"
                    className="rounded-2xl shadow-lg w-full object-cover"
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-lg leading-relaxed"
            >
                <motion.h1
                    className="text-3xl font-bold text-green-500 mb-4"
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Educational Qualification
                </motion.h1>

                <p className="text-gray-700 mb-4">
                    I am currently studying at <span className="text-green-600 font-semibold">
                        Daffodil International University
                    </span>, where I am continuing to build a strong foundation in modern technologies,
                    software development, and problem-solving.
                </p>

                <p className="text-gray-700">
                    Before university, I completed my Higher Secondary Certificate (HSC),
                    and since then, my passion for technology, programming, and creating
                    digital solutions has continued to grow every day. My academic journey
                    has helped me develop both technical and analytical skills, shaping me
                    into a motivated and dedicated learner.
                </p>
            </motion.div>
        </div>
    );
};

export default Education;
