import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { motion } from "framer-motion";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-[6px] text-sm mb-3">
            Contact
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Get In <span className="text-blue-400">Touch</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Let's collaborate on projects, internships, or freelance work.
            Feel free to reach out anytime.
          </p>
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {[
              {
                icon: <FaEnvelope />,
                title: "Email",
                value: "farooqsultan047@gmail.com",
                color: "text-blue-400",
                bg: "bg-blue-500/10",
              },
              {
                icon: <FaPhoneAlt />,
                title: "Phone",
                value: "+92 312 1421989",
                color: "text-green-400",
                bg: "bg-green-500/10",
              },
              {
                icon: <FaMapMarkerAlt />,
                title: "Location",
                value: "Talagang, Pakistan",
                color: "text-red-400",
                bg: "bg-red-500/10",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-5 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-blue-500 transition"
              >
                <div className={`w-14 h-14 flex items-center justify-center rounded-full text-xl ${item.bg} ${item.color}`}>
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-gray-400">{item.value}</p>
                </div>
              </motion.div>
            ))}

            {/* SOCIAL */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/"
                target="_blank"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* RIGHT FORM */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg shadow-xl"
          >
            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 outline-none"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 outline-none resize-none"
              />

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-blue-500 hover:bg-blue-600 font-semibold transition shadow-lg"
              >
                Send Message
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;