
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white py-24 px-6"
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
            Feel free to contact me for collaboration, projects,
            internships, or freelance opportunities.
          </p>
        </div>

        {/* CONTACT CONTENT */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-lg">

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xl">
                  <FaEnvelope />
                </div>

                <div>
                  <h3 className="text-xl font-semibold">
                    Email
                  </h3>

                  <p className="text-gray-400">
                    farooqsultan047@gmail.com
                  </p>
                </div>
              </div>
            </div>

            {/* PHONE */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-lg">

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xl">
                  <FaPhoneAlt />
                </div>

                <div>
                  <h3 className="text-xl font-semibold">
                    Phone
                  </h3>

                  <p className="text-gray-400">
                    +92 312 1421989
                  </p>
                </div>
              </div>
            </div>

            {/* LOCATION */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-lg">

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 text-xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h3 className="text-xl font-semibold">
                    Location
                  </h3>

                  <p className="text-gray-400">
                    Talagang, Pakistan
                  </p>
                </div>
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="flex gap-4 pt-4">

              <a
                href="https://github.com/farooqsutan047"
                target="_blank"
                className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 transition duration-300 text-xl"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/farooqsultan047"
                target="_blank"
                className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 transition duration-300 text-xl"
              >
                <FaLinkedin />
              </a>

            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">

            <form className="space-y-6">

              {/* NAME */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 resize-none"
                ></textarea>
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-xl font-semibold transition duration-300"
              >
                Send Message
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

