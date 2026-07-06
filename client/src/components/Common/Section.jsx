const Section = ({ id, children }) => {
  return (
    <section
      id={id}
      className="min-h-screen w-full px-6 md:px-16 lg:px-24 py-20"
    >
      {children}
    </section>
  );
};

export default Section;