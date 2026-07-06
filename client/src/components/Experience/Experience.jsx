import experience from "../../data/experience";
import SectionHeading from "../common/SectionHeading";
import ExperienceCard from "./ExperienceCard";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-28"
    >
      <div className="max-w-7xl mx-auto px-6">

        <SectionHeading
          subtitle="Career"
          title="Experience"
        />

        <div className="mt-16 space-y-10">

          {experience.map((item) => (
            <ExperienceCard
              key={item.id}
              experience={item}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;