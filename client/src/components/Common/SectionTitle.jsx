const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-16">

      <p className="text-cyan-400 uppercase tracking-[8px]">

        {subtitle}

      </p>

      <h2 className="text-5xl font-bold mt-3">

        {title}

      </h2>

    </div>
  );
};

export default SectionTitle;