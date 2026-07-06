const HeroButtons = () => {
  return (
    <div className="flex flex-wrap gap-5 mt-10">
      {/* View Resume */}
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 rounded-xl bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition-all"
      >
        Resume
      </a>

      {/* Download Resume */}
      <a
        href="/resume.pdf"
        download="resume.pdf"
        className="px-6 py-3 rounded-xl border border-cyan-400 text-white font-semibold hover:bg-cyan-400 hover:text-black transition-all"
      >
        Download Resume
      </a>
    </div>
  );
};

export default HeroButtons;