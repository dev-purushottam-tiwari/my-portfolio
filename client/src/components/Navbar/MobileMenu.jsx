import { motion } from "framer-motion";
import { navLinks } from "../../constants/navigation";

const MobileMenu = ({ setOpen }) => {
  return (
    <motion.div

      initial={{ opacity: 0, x: 300 }}

      animate={{ opacity: 1, x: 0 }}

      exit={{ opacity: 0, x: 300 }}

      className="fixed top-0 right-0 h-screen w-72 bg-[#111827] border-l border-white/10 p-8"

    >
      <button
        className="mb-10"
        onClick={() => setOpen(false)}
      >
        ✕
      </button>

      <ul className="space-y-8">

        {navLinks.map((link) => (

          <li key={link.id}>

            <a
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="text-xl hover:text-cyan-400"
            >
              {link.title}
            </a>

          </li>

        ))}

      </ul>

    </motion.div>
  );
};

export default MobileMenu;