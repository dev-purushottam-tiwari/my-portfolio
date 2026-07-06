import { motion } from "framer-motion";
import skills from "../../data/skills";
import SkillCard from "./SkillCard";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-28 bg-[#050816]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >

          <p className="uppercase tracking-[8px] text-cyan-400 text-sm">
            What I Know
          </p>

          <h2 className="text-5xl font-bold mt-4">
            My Skills
          </h2>

        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {skills.map((skill) => (
            <SkillCard
              key={skill.category}
              category={skill.category}
              items={skill.items}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;