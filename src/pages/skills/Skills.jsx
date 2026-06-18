import React from "react";
import { motion } from "framer-motion";
import { FaCss3Alt, FaHtml5, FaNodeJs, FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiMongodb } from "react-icons/si";

const iconVariant = {
  hidden: { opacity: 0, scale: 0.5, y: 20 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      type: "spring",
    },
  }),
};

const Skills = () => {
  return (
    <div id="Skills" className="max-w-4xl mx-auto p-6 text-center">
      <motion.h1
        className="text-3xl font-bold text-green-500 mb-4 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        My Skills
      </motion.h1>

      <motion.p
        className="text-lg text-gray-700 mb-8 leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        I have experience in modern web technologies and enjoy
        creating fast, responsive, and clean user interfaces.
        Here are the tools and technologies I work with every day.
      </motion.p>

      <div className="flex flex-wrap gap-10 text-green-500 max-w-4xl mx-auto justify-center py-10">
        {[FaHtml5, FaCss3Alt, RiTailwindCssFill, IoLogoJavascript, FaReact, FaNodeJs, SiMongodb, RiNextjsFill].map(
          (Icon, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={iconVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="text-5xl cursor-pointer transition-all drop-shadow-md"
            >
              <Icon />
            </motion.div>
          )
        )}
      </div>
    </div>
  );
};

export default Skills;
