
import { motion } from "framer-motion";
import personal from "../../data/personal";

const stats = [
  {
    number: "4+",
    title: "Projects Completed",
  },
  {
    number: "3 Months",
    title: "Internship",
  },
  {
    number: "7.86",
    title: "CGPA",
  },
  {
    number: "2026",
    title: "Graduation",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-28 bg-[#050816]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >

          <p className="uppercase tracking-[8px] text-cyan-400 text-sm">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold mt-4">
            About Me
          </h2>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 mt-16 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

              <h3 className="text-3xl font-bold mb-6">
                {personal.name}
              </h3>

              <p className="text-slate-300 leading-8">
                I'm a passionate <span className="text-cyan-400 font-semibold">Full Stack MERN Developer</span> and Computer Science Engineering student from <span className="text-cyan-400">{personal.college}</span>.

                <br /><br />

                I enjoy transforming ideas into modern, scalable and user-friendly web applications using technologies like React.js, Node.js, Express.js and MongoDB.

                <br /><br />

                During my learning journey, I've developed multiple full-stack projects including an Attendance Management System, Real-Time Chat Application, Blog Platform and ATS Resume Analyzer.

                <br /><br />

                My goal is to contribute to impactful software products while continuously learning new technologies and growing as a Software Engineer.
              </p>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <div className="grid grid-cols-2 gap-6">

              {stats.map((item) => (

                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(0,229,255,.3)] transition-all duration-300"
                >

                  <h2 className="text-4xl font-bold text-cyan-400">
                    {item.number}
                  </h2>

                  <p className="mt-3 text-slate-300">
                    {item.title}
                  </p>

                </div>

              ))}

            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 mt-6">

              <h3 className="text-2xl font-bold mb-6">
                Quick Information
              </h3>

              <div className="space-y-4 text-slate-300">

                <p>
                  <span className="font-semibold text-cyan-400">
                    Education :
                  </span>{" "}
                  B.Tech Computer Science
                </p>

                <p>
                  <span className="font-semibold text-cyan-400">
                    College :
                  </span>{" "}
                  Budge Budge Institute of Technology
                </p>

                <p>
                  <span className="font-semibold text-cyan-400">
                    CGPA :
                  </span>{" "}
                  7.86
                </p>

                <p>
                  <span className="font-semibold text-cyan-400">
                    Location :
                  </span>{" "}
                  Gurgaon, India
                </p>

                <p>
                  <span className="font-semibold text-cyan-400">
                    Status :
                  </span>{" "}
                  Open to Full-Time Opportunities
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;