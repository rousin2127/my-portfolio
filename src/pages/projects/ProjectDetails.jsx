import React from "react";
import { useParams } from "react-router";
import Event from "../../assets/event.png";
import Dev from "../../assets/dev.png";
import Skill from "../../assets/skill.png";

const projectData = {
  1: {
    name: "Event Management System",
    image: Event,
    techStack: ["React", "Node.js", "MongoDB", "Express", "JWT"],
    description:
      "A platform where users can add, view, and manage events. Includes authentication, protected routes, and dynamic dashboard.",
    liveLink: "https://your-event-live-link.com",
    githubLink: "https://github.com/yourusername/event-client",
    challenges:
      "Implementing JWT authentication and role-based access was challenging. Ensuring responsiveness on all devices also required extra testing.",
    improvements:
      "Plan to add event analytics, calendar integration, and ticket booking system.",
  },

  2: {
    name: "Developer Portfolio",
    image: Dev,
    techStack: ["React", "Tailwind CSS", "Framer Motion"],
    description:
      "A personal developer portfolio showcasing skills, projects, education, and contact details with beautiful animations.",
    liveLink: "https://your-portfolio-live.com",
    githubLink: "https://github.com/yourusername/portfolio-client",
    challenges:
      "Creating smooth animations and maintaining clean UI consistency across every section.",
    improvements:
      "Planning to add a blog system and dark/light theme switcher.",
  },

  3: {
    name: "Skill Learning Platform",
    image: Skill,
    techStack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    description:
      "A learning platform where users can browse courses, enroll, and track learning progress with dashboard insights.",
    liveLink: "https://your-skill-platform.com",
    githubLink: "https://github.com/yourusername/skill-client",
    challenges:
      "Building a flexible enrollment system and handling user data securely.",
    improvements:
      "Planning to add video classes, quizzes, and certificates.",
  },
};

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectData[id];

  if (!project) return <h1 className="text-center text-red-500">Project Not Found</h1>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <img
        src={project.image}
        alt={project.name}
        className="w-full h-64 object-cover rounded-xl shadow-lg mb-6"
      />

      <h1 className="text-3xl font-bold text-green-500 mb-4">
        {project.name}
      </h1>

      {/* Tech Stack */}
      <h2 className="text-xl font-semibold text-green-600 mb-2">Tech Stack:</h2>
      <div className="flex flex-wrap gap-2 mb-6">
        {project.techStack.map((tech, index) => (
          <span
            key={index}
            className="bg-green-100 border border-green-400 text-green-700 px-3 py-1 rounded-full text-sm"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="text-gray-700 mb-6">{project.description}</p>

      {/* Links */}
      <div className="flex gap-4 mb-6">
        <a
          href={project.liveLink}
          target="_blank"
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          Live Project
        </a>
        <a
          href={project.githubLink}
          target="_blank"
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          GitHub Repo
        </a>
      </div>

      {/* Challenges */}
      <h2 className="text-xl font-semibold text-green-600 mb-2">
        Challenges Faced:
      </h2>
      <p className="text-gray-700 mb-6">{project.challenges}</p>

      {/* Improvements */}
      <h2 className="text-xl font-semibold text-green-600 mb-2">
        Future Improvements:
      </h2>
      <p className="text-gray-700">{project.improvements}</p>
    </div>
  );
};

export default ProjectDetails;
