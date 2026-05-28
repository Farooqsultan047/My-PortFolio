function About() {
  const courses = [
    "Algorithms",
    "Networking",
    "DSA & Data Structures",
    "Database & MySQL",
    "Discrete Mathematics",
    "Linear Algebra",
    "Digital Logic Design (DLD)",
    "OOP (Object Oriented Programming)",
    "Information & Communication Technology",
  ];

  const skills = [
    "HTML",
    "CSS",
    "Bootstrap",
    "Tailwind CSS",
    "JavaScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "C++",
    "Java",
    "Python",
    "DSA",
    "UI/UX",
    "Figma",
    "Networking",
    "Postman",
    "Git & GitHub",
  ];

  return (
    <section
      id="about"
      className="min-h-screen bg-black text-white py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto text-center">

        {/* TITLE */}
        <p className="text-blue-400 uppercase tracking-[6px] text-sm mb-3">
          About Me
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Full Stack Developer <br />
          & <span className="text-blue-400">AI Enthusiast</span>
        </h2>

        <p className="text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
          I am <span className="text-white font-semibold">Farooq Sultan</span>,
          an IT student passionate about web development, AI systems, and modern software solutions.
        </p>

        {/* COURSES CARD */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-6 text-blue-400">
            Academic Courses 
          </h3>

          <div className="flex overflow-hidden whitespace-nowrap">
            <div className="flex gap-6 animate-marquee">
              {courses.concat(courses).map((course, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-gray-300"
                >
                  {course}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SKILLS CARD ANIMATION */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-cyan-400">
              
          </h3>

          <div className="flex overflow-hidden whitespace-nowrap">
            <div className="flex gap-6 animate-marquee-reverse">
              {skills.concat(skills).map((skill, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-blue-500/10 border border-blue-500/40 rounded-full text-white hover:bg-blue-500 transition"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-center gap-4 mt-12 flex-wrap">

          <a
            href="#projects"
            className="bg-blue-500 hover:bg-blue-600 px-7 py-3 rounded-full transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-white/20 hover:bg-white hover:text-black px-7 py-3 rounded-full transition"
          >
            Contact Me
          </a>

        </div>

      </div>

      {/* ANIMATION STYLE */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .animate-marquee {
          animation: marquee 80s linear infinite;
        }

        .animate-marquee-reverse {
          animation: marquee-reverse 80s linear infinite;
        }
      `}</style>

    </section>
  );
}

export default About;