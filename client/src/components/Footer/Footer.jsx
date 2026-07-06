import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#050816] border-t border-white/10 mt-24">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top */}

        <div className="grid md:grid-cols-3 gap-10">

          {/* Left */}

          <div>

            <h2 className="text-3xl font-bold">
              <span className="text-cyan-400">Purushottam</span> Tiwari
            </h2>

            <p className="text-slate-400 mt-5 leading-8">
              Full Stack MERN Developer passionate about building
              scalable, responsive and user-friendly web applications
              using modern technologies.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-300">

              <li>
                <a href="#home" className="hover:text-cyan-400">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-cyan-400">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="hover:text-cyan-400">
                  Skills
                </a>
              </li>

              <li>
                <a href="#projects" className="hover:text-cyan-400">
                  Projects
                </a>
              </li>

              <li>
                <a href="#experience" className="hover:text-cyan-400">
                  Experience
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-cyan-400">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Contact
            </h3>

            <p className="text-slate-300">
              📧 purushottamtiwari701@gmail.com
            </p>

            <p className="text-slate-300 mt-3">
              📍 Gurgaon, India
            </p>

            <div className="flex gap-5 mt-8 text-2xl">

              <a
                href="https://github.com/dev-purushottam-tiwari"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/purushottam-kr-tiwari"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:purushottamtiwari701@gmail.com"
                className="hover:text-cyan-400 transition"
              >
                <FaEnvelope />
              </a>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-slate-400 flex items-center gap-2">

            © {currentYear} Purushottam Tiwari

            <FaHeart className="text-red-500" />

            All Rights Reserved.

          </p>

          <button
            onClick={scrollTop}
            className="mt-5 md:mt-0 h-12 w-12 rounded-full bg-cyan-400 text-black flex items-center justify-center hover:scale-110 transition"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;