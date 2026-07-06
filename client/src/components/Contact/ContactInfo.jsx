import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import contact from "../../data/contact";

const ContactInfo = () => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

      <h2 className="text-3xl font-bold mb-8">
        Get In Touch
      </h2>

      <div className="space-y-6">

        <div className="flex gap-4 items-center">
          <FaEnvelope className="text-cyan-400 text-xl" />
          <a
            href={`mailto:${contact.email}`}
            className="hover:text-cyan-400"
          >
            {contact.email}
          </a>
        </div>

        <div className="flex gap-4 items-center">
          <FaPhone className="text-cyan-400 text-xl" />
          <span>{contact.phone}</span>
        </div>

        <div className="flex gap-4 items-center">
          <FaMapMarkerAlt className="text-cyan-400 text-xl" />
          <span>{contact.location}</span>
        </div>

      </div>

      <div className="mt-10">

        <p className="text-cyan-400 font-semibold mb-4">
          Availability
        </p>

        <p className="text-slate-300">
          {contact.availability}
        </p>

      </div>

      <div className="flex gap-6 mt-10 text-2xl">

        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-400"
        >
          <FaGithub />
        </a>

        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-400"
        >
          <FaLinkedin />
        </a>

      </div>

    </div>
  );
};

export default ContactInfo;