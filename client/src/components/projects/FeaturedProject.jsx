import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import TechBadge from "./TechBadge";

const FeaturedProject = ({ project }) => {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="grid lg:grid-cols-2 gap-12 items-center rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(0,229,255,.25)] transition-all duration-500"
    >
      {/* Project Image */}

      <div className="overflow-hidden h-full">

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
        />

      </div>

      {/* Content */}

      <div className="p-10">

        <p className="uppercase tracking-[5px] text-cyan-400 text-sm">
          Featured Project
        </p>

        <h2 className="text-4xl font-bold mt-4">
          {project.title}
        </h2>

        <p className="text-slate-300 leading-8 mt-6">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="flex flex-wrap gap-3 mt-8">

          {project.tech.map((tech) => (
            <TechBadge key={tech} text={tech} />
          ))}

        </div>

        {/* Buttons */}

        <div className="flex gap-5 mt-10 flex-wrap">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            <FaGithub />
            GitHub
          </a>

          {project.live !== "#" && (

            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition"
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

export default FeaturedProject;