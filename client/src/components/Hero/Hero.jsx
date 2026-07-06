import HeroContent from "./HeroContent";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-7xl w-full">
        <HeroContent />
      </div>
    </section>
  );
};

export default Hero;