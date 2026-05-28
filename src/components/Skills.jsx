
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaJava,
  FaPython,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiExpress, SiCplusplus } from "react-icons/si";

function Skills() {
  const categories = [
    {
      title: "Frontend",
      icon: <FaReact className="text-blue-400 text-2xl" />,
      skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Next.js"],
    },
    {
      title: "Backend",
      icon: <FaNodeJs className="text-green-500 text-2xl" />,
      skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL"],
    },
    {
      title: "Programming",
      icon: <FaPython className="text-yellow-400 text-2xl" />,
      skills: ["C++", "Java", "Python", "OOP", "DSA", "Algorithms"],
    },
    {
      title: "Tools",
      icon: <FaGitAlt className="text-orange-500 text-2xl" />,
      skills: ["Git", "GitHub", "VS Code", "Postman", "IntelliJ IDEA"],
    },
    {
      title: "Web Development",
      icon: <SiTailwindcss className="text-cyan-400 text-2xl" />,
      skills: [
        "Responsive UI",
        "Component Design",
        "API Integration",
        "Full Stack Apps",
      ],
    },
    {
      title: "Networking",
      icon: <SiMongodb className="text-green-400 text-2xl" />,
      skills: [
        "Networking Basics",
        "Cisco Packet Tracer",
        "VLAN Setup",
        "IP Addressing",
      ],
    },
  ];

  return (
    <section id="skills" className="bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold">
            My <span className="text-blue-400">Skills</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Modern full-stack development, AI basics, networking, and
            professional tools experience.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {categories.map((cat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 shadow-lg hover:shadow-blue-500/20 hover:border-blue-500"
            >
              {/* HEADER */}
              <div className="flex items-center gap-3 mb-4">
                {cat.icon}
                <h3 className="text-xl font-bold">{cat.title}</h3>
              </div>

              {/* SKILLS */}
              <ul className="space-y-2 text-gray-300">
                {cat.skills.map((skill, i) => (
                  <li
                    key={i}
                    className="hover:text-blue-400 transition cursor-default"
                  >
                    • {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;

