import React, { useState } from "react";
import { motion } from "framer-motion";
import Aimg from "../../assets/md.png"
const About = () => {
  const [activeTab, setActiveTab] = useState("about");

  const tabContent = {
    about: "I'm a passionate developer who loves building clean, functional and meaningful digital experiences. I enjoy coding, learning new technologies, and turning ideas into real-world projects.",

    journey:
      "My programming journey began with simple HTML pages. Over time, I explored JavaScript, React, and backend development. Creating real projects taught me more than anything else.",

    work:
      "I enjoy UI/UX design, frontend development, API integration, and building full-stack applications. React, Next.js, and Node.js are my favorite tools to work with.",

    interests:
      "Outside coding, I enjoy football, photography, drawing, and exploring new music. These hobbies help refresh my mind and inspire creativity.",
  };

  return (
    <div id="About" className="max-w-6xl mx-auto py-6 px-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE — IMAGE */}
        <motion.img
          src={Aimg}
          alt="profile"
          className=" lg:h-100 transform scale-x-[-1] h-80 rounded-lg"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        />

        {/* RIGHT SIDE — TEXT + BUTTON LINKS */}
        <div>
          <motion.h1
            className="text-3xl font-bold text-green-600 mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About Me
          </motion.h1>

          {/* Short intro */}
          <motion.p
            className="text-lg text-gray-700 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            I am a developer who loves creating modern, user-friendly, and efficient web applications.
            Technology inspires me, and I enjoy solving problems through code.
          </motion.p>

          {/* LINKS */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setActiveTab("journey")}
              className={`px-4 py-2 rounded-lg  cursor-pointer ${
                activeTab === "journey"
                  ? " text-white "
                  : "border-green-500 text-green-600"
              }`}
            >
              Programming Journey
            </button>

            <button
              onClick={() => setActiveTab("work")}
              className={`px-4 py-2 rounded-lg  ${
                activeTab === "work"
                  ? " text-white "
                  : " text-green-600"
              }`}
            >
              Work I Enjoy
            </button>

            <button
              onClick={() => setActiveTab("interests")}
              className={`px-4 py-2 rounded-lg  ${
                activeTab === "interests"
                  ? " text-white "
                  : "text-green-600"
              }`}
            >
              Interests
            </button>
          </div>

          {/* DETAILS APPEAR HERE */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-green-50   p-4 rounded-xl text-green-700 shadow"
          >
            {tabContent[activeTab]}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
