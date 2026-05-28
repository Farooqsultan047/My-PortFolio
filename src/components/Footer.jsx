
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      id="footer"
      className="bg-black text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* TOP SECTION */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* LEFT */}
          <div>
            <h2 className="text-3xl font-bold text-blue-400">
              Farooq Sultan
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Full Stack Developer & AI Enthusiast passionate about
              building modern web applications, intelligent systems,
              and responsive digital experiences.
            </p>
          </div>

          {/* CENTER */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <a
                  href="#home"
                  className="hover:text-blue-400 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover:text-blue-400 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#projects"
                  className="hover:text-blue-400 transition"
                >
                  Projects
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-blue-400 transition"
                >
                  Contact
                </a>
              </li>

            </ul>
          </div>

          {/* RIGHT */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Connect With Me
            </h3>

            <div className="flex gap-4">

              <a
                href="https://github.com/farooqsultan047"
                target="_blank"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 transition"
              >
                <FaGithub size={20} />
              </a>

                <a
               href="https://wa.me/923121421989"
                target="_blank"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 transition"
              >
                <FaWhatsapp size={20} />
              </a>
              
              <a
                href="https://linkedin.com/in/farooqsultan047"
                target="_blank"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 transition"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 transition"
              >
                <FaInstagram size={20} />
              </a>

            </div>

            <p className="text-gray-500 mt-5 text-sm">
              Email: farooqsultan047@gmail.com
            </p>

            <p className="text-gray-500 text-sm">
              Pakistan
            </p>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center">
            © 2026 Farooq Sultan. All Rights Reserved.
          </p>

          {/* SCROLL TO TOP */}
          <a
            href="#home"
            className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center hover:bg-blue-600 transition"
          >
            <FaArrowUp />
          </a>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
