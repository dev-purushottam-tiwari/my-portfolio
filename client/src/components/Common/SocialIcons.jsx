import { motion } from "framer-motion";
import social from "../../data/social";

const SocialIcons = () => {
  return (
    <div className="flex items-center gap-5">
      {social.map((item) => {
        const Icon = item.icon;

        return (
          <motion.a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.15,
              y: -5,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="
              h-12
              w-12
              rounded-xl
              bg-white/5
              border
              border-white/10
              backdrop-blur-lg
              flex
              items-center
              justify-center
              text-cyan-400
              text-xl
              transition-all
              duration-300
              hover:bg-cyan-400
              hover:text-black
              hover:shadow-[0_0_30px_rgba(0,229,255,.5)]
            "
          >
            <Icon />
          </motion.a>
        );
      })}
    </div>
  );
};

export default SocialIcons;