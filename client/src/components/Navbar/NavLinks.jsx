import { navLinks } from "../../constants/navigation";

const NavLinks = () => {
  return (
    <ul className="flex items-center gap-10">

      {navLinks.map((link) => (

        <li key={link.id}>

          <a
            href={`#${link.id}`}
            className="text-gray-300 hover:text-cyan-400 transition-all duration-300"
          >
            {link.title}
          </a>

        </li>

      ))}

    </ul>
  );
};

export default NavLinks;