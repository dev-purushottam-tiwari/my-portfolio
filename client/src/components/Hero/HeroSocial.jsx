import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const HeroSocial = () => {
  return (
    <div className="flex gap-6 mt-10 text-3xl">

      {/* GitHub */}
      <a
        href="https://github.com/dev-purushottam-tiwari"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-cyan-400 transition duration-300"
      >
        <FaGithub />
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/purushottam-kr-tiwari/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-cyan-400 transition duration-300"
      >
        <FaLinkedin />
      </a>

      {/* Email */}
      <a
        href="mailto:purushottamtiwari701@gmail.com"
        className="hover:text-cyan-400 transition duration-300"
      >
        <FaEnvelope />
      </a>

    </div>
  );
};

export default HeroSocial;