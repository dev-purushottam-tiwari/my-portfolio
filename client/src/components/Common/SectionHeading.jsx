import { motion } from "framer-motion";

const SectionHeading = ({ title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .7 }}
      className="mb-16"
    >
      <p className="uppercase tracking-[8px] text-cyan-400 text-sm">

        {subtitle}

      </p>

      <h2 className="text-4xl md:text-5xl font-bold mt-3">

        {title}

      </h2>

    </motion.div>
  );
};

export default SectionHeading;