import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import TechBadge from "./TechBadge";

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      transition={{
        duration: 0.3,
      }}
      className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(0,229,255,.25)] transition-all duration-500"
    >
      {/* Image */}

      <div className="overflow-hidden h-60">

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
        />

      </div>

      {/* Content */}

      <div className="p-7">

        <h2 className="text-2xl font-bold">
          {project.title}
        </h2>

        <p className="text-slate-300 leading-7 mt-5">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="flex flex-wrap gap-2 mt-6">

          {project.tech.map((tech) => (
            <TechBadge
              key={tech}
              text={tech}
            />
          ))}

        </div>

        {/* Buttons */}

        <div className="flex gap-4 mt-8 flex-wrap">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-cyan-400 text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            <FaGithub />
            GitHub
          </a>

          {project.live !== "#" && (

            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-cyan-400 px-5 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition"
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>

          )}

        </div>

      </div>
    </motion.div>
  );
};

export default ProjectCard;