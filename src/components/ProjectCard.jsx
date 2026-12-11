import React from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const linkProps = { target: "_blank", rel: "noopener noreferrer" };

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2";

const ProjectCard = ({ project }) => {
  const { title, description, tech = [], github, demo, image } = project;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gray-900 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Media */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={`${title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200">
            {/* Same grid texture as the hero */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:28px_28px]"></div>
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40"></div>
            <span
              aria-hidden="true"
              className="relative select-none text-7xl font-bold text-gray-300 transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
            >
              {title.charAt(0)}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-grow flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-gray-900">
            {title}
          </h3>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 h-5 w-5 flex-shrink-0 text-gray-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black motion-reduce:transform-none"
          />
        </div>

        <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 line-clamp-3">
          {description}
        </p>

        {tech.length > 0 && (
          <ul className="mb-6 flex flex-wrap gap-2">
            {tech.map((item, index) => (
              <li
                key={index}
                className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700"
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        {(github || demo) && (
          <div className="mt-auto flex flex-wrap gap-3 border-t border-gray-100 pt-5">
            {demo && (
              <a
                href={demo}
                {...linkProps}
                className={`inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 ${focusRing}`}
              >
                <ExternalLink className="h-4 w-4" />
                Live demo
              </a>
            )}
            {github && (
              <a
                href={github}
                {...linkProps}
                className={`inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors duration-300 hover:border-black hover:text-black ${focusRing}`}
              >
                <FaGithub className="h-4 w-4" />
                Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
