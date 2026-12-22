import React from "react";
import ProjectCard from "./ProjectCard";
import fivedcImage from "../assets/fivedc.png";

// Projects Data
const projects = [
  {
    title: "5DegreeCurve",
    description:
      "A modern and responsive architecture website showcasing innovative architectural designs, creative spaces, and professional design services. Built with React, React Router, and Tailwind CSS to deliver a smooth and user-friendly browsing experience.",
    tech: ["React", "React Router", "Tailwind CSS"],
    image: fivedcImage,
    github: "https://github.com/pramodsuthar41/5degreecurve",
    demo: "https://5-degree-curve.vercel.app/home",
  },
];

const Projects = ({ hasAnimated }) => {
  return (
    <section id="projects" className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 delay-300 ${
            hasAnimated.projects
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Heading */}
          <h2 className="text-4xl font-bold mb-12 text-center">
            Featured Projects
          </h2>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
