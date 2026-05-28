
function Skills() {
  const skills = [
    // Frontend
    { name: "HTML", level: 95 },
    { name: "CSS", level: 92 },
    { name: "Bootstrap", level: 85 },
    { name: "Tailwind CSS", level: 93 },
    { name: "JavaScript", level: 92 },
    { name: "React.js", level: 90 },
    { name: "Next.js", level: 80 },

    // Backend
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 83 },
    { name: "REST APIs", level: 85 },

    // Database
    { name: "MongoDB", level: 82 },
    { name: "MySQL", level: 80 },

    // Programming Languages
    { name: "C++", level: 85 },
    { name: "Java", level: 82 },
    { name: "Python", level: 78 },

    // CS Core
    { name: "Data Structures (DSA)", level: 80 },
    { name: "OOP Concepts", level: 85 },
    { name: "Algorithms", level: 78 },

    // Tools & Platforms
    { name: "Git", level: 85 },
    { name: "GitHub", level: 88 },
    { name: "VS Code", level: 95 },
    { name: "IntelliJ IDEA", level: 80 },
    { name: "CodeBlocks", level: 80 },
    { name: "Postman (API Testing)", level: 85 },

    // Design & UI/UX
    { name: "Figma", level: 80 },
    { name: "UI/UX Design", level: 82 },

    // Networking
    { name: "Computer Networking", level: 78 },
    { name: "Cisco Packet Tracer", level: 80 },
    { name: "VLAN Configuration", level: 75 },

    // Other
    { name: "Problem Solving", level: 85 },
    { name: "Team Work", level: 88 },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-[6px] text-sm mb-3">
            Skills
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            My <span className="text-blue-400">Technical Skills</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Full-stack development, backend APIs, databases, networking,
            AI basics, and modern development tools including Postman, Git,
            and professional IDEs.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg hover:border-blue-500/40 transition"
            >

              {/* TOP */}
              <div className="flex justify-between mb-2">
                <span className="text-white font-semibold">
                  {skill.name}
                </span>
                <span className="text-blue-400">
                  {skill.level}%
                </span>
              </div>

              {/* BAR */}
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

