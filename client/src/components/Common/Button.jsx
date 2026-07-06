import { motion } from "framer-motion";

const Button = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: .95,
      }}
      className={`

px-7

py-3

rounded-full

bg-cyan-400

text-black

font-semibold

shadow-[0_0_30px_rgba(0,229,255,.4)]

transition-all

duration-300

hover:shadow-[0_0_50px_rgba(0,229,255,.7)]

${className}

`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;