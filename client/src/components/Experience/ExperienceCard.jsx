import { motion } from "framer-motion";

const ExperienceCard = ({ experience }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h2 className="text-3xl font-bold">
            {experience.role}
          </h2>

          <p className="text-cyan-400 mt-2">
            {experience.company}
          </p>

          <p className="text-slate-400 mt-1">
            {experience.location}
          </p>

        </div>

        <span className="mt-4 lg:mt-0 px-4 py-2 rounded-full border border-cyan-400 text-cyan-400 text-sm">
          {experience.duration}
        </span>

      </div>

      <p className="text-slate-300 leading-8 mt-8">
        {experience.description}
      </p>

      {/* Responsibilities */}

      <div className="mt-10">

        <h3 className="text-xl font-semibold mb-4">
          Responsibilities
        </h3>

        <ul className="space-y-3 list-disc list-inside text-slate-300">

          {experience.responsibilities.map((item, index) => (
            <li key={index}>{item}</li>
          ))}

        </ul>

      </div>

      {/* Technologies */}

      <div className="mt-10">

        <h3 className="text-xl font-semibold mb-4">
          Technologies
        </h3>

        <div className="flex flex-wrap gap-3">

          {experience.technologies.map((tech, index) => (
            <span
              key={index}
              className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400 text-cyan-300"
            >
              {tech}
            </span>
          ))}

        </div>

      </div>

      {/* Achievements */}

      <div className="mt-10">

        <h3 className="text-xl font-semibold mb-4">
          Key Achievements
        </h3>

        <ul className="space-y-3 list-disc list-inside text-slate-300">

          {experience.achievements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}

        </ul>

      </div>

    </motion.div>
  );
};

export default ExperienceCard;