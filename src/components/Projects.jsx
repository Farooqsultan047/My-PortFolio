
function Projects() {
  const projects = [
    {
      title: "Toronto Chauffeurs Website",
      description:
        "Developed a fully responsive luxury chauffeur service website using React.js, Tailwind CSS, and React Router DOM with modern UI/UX and reusable components.",
      tech: ["React.js", "Tailwind CSS", "React Router"],
      link: "https://effortless-youtiao-1b603f.netlify.app",
    },

    {
      title: "Army Dog Security Alert System",
      description:
        "Smart security alert system for army dog centers with theft detection, emergency alarms, automatic alerts, and monitoring features.",
      tech: ["Security System", "React", "AI"],
      link: "https://startling-tartufo-b6ccc5.netlify.app",
    },

    {
      title: "Solar Monitoring & Management System",
      description:
        "Real-time solar energy monitoring platform for tracking battery performance, power generation, and energy consumption with dashboard analytics.",
      tech: ["React", "Dashboard", "Monitoring"],
      link: "https://sweet-druid-aaeb75.netlify.app",
    },

    {
      title: "Figma to Web Implementation",
      description:
        "Converted UI/UX design from Figma into a fully responsive and pixel-perfect modern web interface.",
      tech: ["Figma", "Frontend", "Responsive Design"],
      link: "https://steady-zuccutto-d2c9b7.netlify.app",
    },

    {
      title: "Amazon Clone",
      description:
        "Modern ecommerce frontend inspired by Amazon with responsive layouts and clean user interface.",
      tech: ["React.js", "CSS", "Ecommerce"],
      link: "#",
    },

    {
      title: "Netflix Clone",
      description:
        "Responsive Netflix clone with attractive UI design and reusable React components.",
      tech: ["React.js", "UI Design", "Frontend"],
      link: "#",
    },

    {
      title: "Student Management System",
      description:
        "Java-based student management system with CRUD operations and data handling features.",
      tech: ["Java", "OOP", "Management System"],
      link: "#",
    },

    {
      title: "Basic Calculator",
      description:
        "Simple Java calculator application performing arithmetic operations with clean user interaction.",
      tech: ["Java", "Calculator", "Programming"],
      link: "#",
    },

    {
      title: "Product of Sale System",
      description:
        "Java application for product sales management with calculations and customer handling functionalities.",
      tech: ["Java", "OOP", "Sales System"],
      link: "#",
    },

    {
      title: "Library Management System",
      description:
        "Java-based library management software for book records, issuing, and management operations.",
      tech: ["Java", "Management", "Database"],
      link: "#",
    },

    {
      title: "Jewelry Shop System",
      description:
        "Jewelry shop management application developed in Java with price calculations and customer handling.",
      tech: ["Java", "Swing", "OOP"],
      link: "#",
    },

    {
      title: "Office VLAN System",
      description:
        "Designed and configured VLAN-based office networking infrastructure with routers, switches, and communication setup.",
      tech: ["Networking", "Cisco", "VLAN"],
      link: "#",
    },

    {
      title: "Network Communication Configuration",
      description:
        "Configured PCs, hubs, switches, routers, HTTP, FTP, DNS, and Email services for enterprise network communication.",
      tech: ["Networking", "HTTP", "DNS"],
      link: "#",
    },

    {
      title: "Network Monitor System",
      description:
        "Real-time network traffic analysis system with bandwidth monitoring, active connection tracking, and protocol statistics.",
      tech: ["Networking", "Monitoring", "Security"],
      link: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">

          <p className="text-blue-400 uppercase tracking-[6px] text-sm mb-3">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            My <span className="text-blue-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-3xl mx-auto">
            A collection of my frontend, full stack, AI, Java, and networking
            projects built using modern technologies and practical development concepts.
          </p>
        </div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-lg hover:-translate-y-2 hover:border-blue-500/40 transition duration-300 shadow-xl"
            >

              {/* PROJECT TITLE */}
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mb-6">

                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20"
                  >
                    {tech}
                  </span>
                ))}

              </div>

              {/* BUTTON */}
              <a
                href={project.link}
                target="_blank"
                className="inline-block bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-full transition duration-300"
              >
                Live Demo
              </a>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;