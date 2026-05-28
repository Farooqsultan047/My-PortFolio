
import {
  FaCode,
  FaLaptopCode,
  FaRobot,
  FaPaintBrush,
  FaServer,
  FaNetworkWired,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: "Frontend Development",
      description:
        "Modern, responsive and interactive websites using React.js, Tailwind CSS and Next.js.",
    },
    {
      icon: <FaServer />,
      title: "Full Stack Development",
      description:
        "Complete web applications with frontend, backend, APIs, authentication and database integration.",
    },
    {
      icon: <FaRobot />,
      title: "AI Solutions",
      description:
        "AI-based systems, automation ideas, smart dashboards and intelligent applications.",
    },
    {
      icon: <FaPaintBrush />,
      title: "UI / UX Design",
      description:
        "Clean and modern user interfaces with responsive layouts and professional user experience.",
    },
    {
      icon: <FaCode />,
      title: "Java Applications",
      description:
        "Desktop-based Java projects using OOP concepts, Swing GUI and management systems.",
    },
    {
      icon: <FaNetworkWired />,
      title: "Networking Projects",
      description:
        "VLAN systems, network monitoring, routing configurations and communication infrastructure setup.",
    },
  ];

  return (
    <section
      id="services"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-[6px] text-sm mb-3">
            Services
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            My <span className="text-blue-400">Services</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            I provide modern development solutions including frontend,
            backend, AI systems, networking, and UI/UX design.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:-translate-y-2 hover:border-blue-500/40 transition duration-300 shadow-xl"
            >

              {/* ICON */}
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center text-3xl mb-6">
                {service.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;

