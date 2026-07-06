const TechBadge = ({ text }) => {
  return (
    <span
      className="
        px-4
        py-2
        rounded-full
        bg-cyan-500/10
        border
        border-cyan-400/40
        text-cyan-300
        text-sm
        font-medium
        transition-all
        duration-300
        hover:bg-cyan-500/20
        hover:scale-105
      "
    >
      {text}
    </span>
  );
};

export default TechBadge;