import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import profile from "../assets/profile.png";


function Hero() {
  const texts = [
    "Full Stack Developer",
    "React Developer",
    "AI Enthusiast",
    "UI/UX Builder",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-r from-black via-gray-900 to-black text-white px-6"
    >
      <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl w-full">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I'm{" "}
            <span className="text-blue-400">Farooq Sultan</span>
          </h1>

          {/* Animated TEXT */}
          <h2 className="text-xl md:text-2xl mt-4 text-gray-300 h-8 font-medium">
            {texts[index]}
          </h2>

          <p className="mt-5 text-gray-400 leading-relaxed">
            I build modern full-stack applications and AI-powered systems
            using React, Node.js and modern web technologies.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">

            <a
              href="#projects"
              className="bg-blue-500 px-6 py-3 rounded-full hover:bg-blue-600 transition shadow-lg"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
            >
              Contact Me
            </a>

        

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex justify-center"
        >
          <div className="p-4 rounded-3xl bg-white/10 backdrop-blur-md shadow-2xl border border-white/10">
            <img
              src={profile}
              alt="profile"
              className="w-64 h-64 object-cover rounded-2xl"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;