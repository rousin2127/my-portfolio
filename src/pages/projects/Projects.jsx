import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import Event from "../../assets/event.png";
import Dev from "../../assets/dev.png";
import Skill from "../../assets/skill.png";

const projects = [
  {
    id: 1,
    name: "Event Management System",
    image: Event,
  },
  {
    id: 2,
    name: "Developer Portfolio",
    image: Dev,
  },
  {
    id: 3,
    name: "Skill Learning Platform",
    image: Skill,
  },
];

const Projects = () => {
  return (
    <div id="Projects" className="max-w-6xl mx-auto py-10 px-10">
      <motion.h1
        className="text-3xl font-bold text-green-500 mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        My Projects
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ y: -6 }}
            className="bg-green-50 border border-green-400 rounded-xl shadow-lg p-4"
          >
            <img
              src={project.image}
              alt={project.name}
              className="rounded-lg w-full h-40 object-cover mb-4"
            />

            <h2 className="text-xl font-semibold text-green-700 mb-4">
              {project.name}
            </h2>

            <Link to={`/home/project/${project.id}`}>
              <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition cursor-pointer">
                View Details
              </button>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
