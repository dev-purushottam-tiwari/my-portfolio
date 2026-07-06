import { TypeAnimation } from "react-type-animation";
import HeroButtons from "./HeroButtons";
import HeroSocial from "./HeroSocial";
import HeroCanvas from "./HeroCanvas";

const HeroContent = () => {
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">

      {/* Left Side */}

      <div className="z-10">

        <p className="text-cyan-400 text-2xl font-medium">
          👋 Hello, I'm
        </p>

        <h1 className="mt-4 text-6xl lg:text-7xl font-extrabold leading-tight">
          Purushottam
          <br />
          Tiwari
        </h1>

        <div className="mt-6 text-3xl font-semibold text-gray-300 h-12">

          <TypeAnimation
            sequence={[
              "Full Stack MERN Developer",
              2000,
              "React Developer",
              2000,
              "Node.js Developer",
              2000,
              "Java Programmer",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />

        </div>

        <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
          I build modern, scalable and responsive web applications using
          React, Node.js, Express.js and MongoDB. I enjoy solving real-world
          problems through clean code and innovative technology.
        </p>

        <div className="mt-10">
          <HeroButtons />
        </div>

        <div className="mt-8">
          <HeroSocial />
        </div>

      </div>

      {/* Right Side */}

      <div className="relative h-[600px] w-full">

        <HeroCanvas />

      </div>

    </div>
  );
};

export default HeroContent;