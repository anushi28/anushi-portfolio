"use client"

import { motion } from "framer-motion"

export default function Home() {
  return (
    <main className="bg-[#f9fafc] text-gray-900 overflow-x-hidden">

 {/* ================= NAVBAR ================= */}
 <nav style={{
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  display: "flex",
  justifyContent: "center",
  paddingTop: "10px",
  zIndex: 50
}}>
  <div style={{
    display: "flex",
    gap: "60px",
    fontSize: "18px",
    fontWeight: 600,
  }}>
    
    <a href="#home" className="navlink">Home</a>
    <a href="#about" className="navlink">About</a>
    <a href="#projects" className="navlink">Projects</a>
    <a href="#contact" className="navlink">Contact</a>

  </div>
</nav>











      {/* ================= HERO ================= */}
      <section id="home" className="min-h-screen flex items-center pt-40 px-8">


        <div className="absolute top-20 left-10 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-40"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-bold leading-tight"
            >
              Hi, I'm <span className="text-blue-600">Anushi Jain</span>
              <br />
              MERN Developer & AI Builder
            </motion.h1>

            <p className="text-gray-600 mt-8 text-lg leading-relaxed max-w-xl">
              I specialize in building scalable full-stack web applications 
              using MongoDB, Express, React and Node.js.
              <br /><br />
              Currently expanding into AI automation, Custom GPT systems,
              workflow tools and modern UI design.
              <br /><br />
              I love clean architecture, intuitive interfaces and solving 
              real-world problems using technology.
            </p>

            <div style={{ 
  marginTop: "40px", 
  display: "flex", 
  alignItems: "center" 
}}>

  <a
    href="#projects"
    style={{
      backgroundColor: "#2563eb",
      color: "white",
      padding: "12px 32px",
      borderRadius: "999px",
      textDecoration: "none",
      marginRight: "30px"
    }}
  >
    View Work
  </a>

  <a
    href="/resume.pdf"
    style={{
      border: "2px solid #2563eb",
      padding: "12px 32px",
      borderRadius: "999px",
      textDecoration: "none",
      color: "#2563eb"
    }}
  >
    Download Resume
  </a>

</div>

          </div>

          {/* RIGHT PROFILE CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl p-14 text-center"
          >
            <div className="w-36 h-36 mx-auto rounded-full bg-blue-100 mb-6"></div>
            <h3 className="font-semibold text-2xl">Anushi Jain</h3>
            <p className="text-gray-500 text-sm mt-2">
              Full-Stack Developer & AI Automation Enthusiast
            </p>
            <p className="text-gray-400 text-xs mt-4">
              2+ Years Experience | MERN Stack | AI Tools | Automation
            </p>
          </motion.div>

        </div>
      </section>


      {/* ================= ABOUT ================= */}
      <section id="about" className="py-36 bg-white">
        <div className="max-w-5xl mx-auto px-8 text-center">

          <h2 className="text-4xl font-bold mb-10">
            About Me
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            With 2+ years of hands-on experience in full-stack development,
            I’ve built responsive, scalable and user-centric applications.
            <br /><br />
            My focus lies in writing clean code, optimizing performance and
            building intuitive UI/UX experiences.
            <br /><br />
            Beyond traditional web development, I actively explore Artificial
            Intelligence, workflow automation and custom GPT systems to build
            intelligent digital solutions.
          </p>

        </div>
      </section>


      {/* ================= PROJECTS ================= */}
      <section id="projects" className="py-36 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-4xl font-bold text-center mb-20">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-12">

            <Project title="FunHub – MERN App" link="https://funhub-x4cj.onrender.com" />
            <Project title="Custom GPT – Samayik" link="https://chatgpt.com/g/g-695389ff76d8819195a8151735465319-saamyik" />
            <Project title="Gurukul Multilingual Website" link="https://gurukuldemo.onrender.com" />
            <Project title="Full Stack Todo App" link="https://todo-frontend-ibck.onrender.com" />

          </div>

        </div>
      </section>


      {/* ================= CONTACT ================= */}
      <section id="contact" className="py-36 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-5xl mx-auto px-8 text-center">

          <h2 className="text-4xl font-bold mb-6">
            Let’s Connect
          </h2>

          <p className="text-gray-600 text-lg mb-16">
            Open to freelance projects, internships and collaborations.
          </p>

          <div className="grid md:grid-cols-3 gap-8">

            <ContactCard label="Email" value="jainanushi63@gmail.com" link="mailto:jainanushi63@gmail.com" />
            <ContactCard label="GitHub" value="github.com/anushi28" link="https://github.com/anushi28" />
            <ContactCard label="LinkedIn" value="anushi-jain" link="https://linkedin.com/in/anushi-jain-3aa473275" />

          </div>

        </div>
      </section>


      <footer className="text-center py-12 text-gray-400">
        © 2026 Anushi Jain
      </footer>

    </main>
  )
}


function Project({ title, link }: { title: string; link: string }) {
  return (
    <motion.a
      whileHover={{ y: -8 }}
      href={link}
      target="_blank"
      className="bg-white p-10 rounded-2xl border hover:shadow-xl transition"
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-500 mt-3">View project →</p>
    </motion.a>
  )
}

function ContactCard({ label, value, link }: { label: string; value: string; link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      className="bg-white p-10 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition"
    >
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-semibold text-blue-600 mt-2">{value}</p>
    </a>
  )
}
