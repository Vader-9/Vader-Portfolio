import { motion } from "framer-motion";
import { MessageCircle, Mail } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold"
        >
          Welcome to My Portfolio
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mt-4 text-2xl md:text-3xl font-semibold"
        >
          I am Usideme Williams
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 text-lg text-slate-400 max-w-xl"
        >
          A frontend Web Developer specializing in React, TypeScript, and Tailwind CSS.
        </motion.p>
      </section>

      {/* About */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold mb-4"
        >
          About Me
        </motion.h2>

        <p className="text-slate-400 leading-relaxed">
          I am a frontend web developer with 2 years of experience building modern,
          responsive web applications. I focus on clean UI, smooth user experience,
          and scalable component-based architecture.
        </p>
      </section>

      {/* Skills */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold mb-6"
        >
          Skills
        </motion.h2>

        <div className="flex flex-wrap gap-3">
          {["JavaScript", "React", "TypeScript", "Tailwind CSS"].map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="px-4 py-2 rounded-full bg-slate-800 text-sm"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold mb-10"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "E-commerce Website",
              desc: "A modern e-commerce platform built with React and Tailwind CSS.",
              link: "https://nova-store-hscm.vercel.app/",
            },
            {
              title: "Movie Website",
              desc: "A movie browsing website with dynamic content and clean UI.",
              link: "https://nova-movies-delta.vercel.app/",
            },
            {
              title: "Admin Dashboard",
              desc: "A responsive admin dashboard with charts, tables, and clean UI layout.",
              link: "https://admin-dashboard03.netlify.app/",
            },
            {
              title: "Chippers Gym Website",
              desc: "A modern fitness website built with a clean UI, responsive layout, and smooth user experience.",
              link: "https://chippers-gym.netlify.app/",
            },
            {
              title: "Chaso",
              desc: "A modern video platform UI inspired by YouTube, built with a clean and responsive design.",
              link: "https://yt-project0.netlify.app/",
            },
          ].map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-900 rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-slate-400 mb-4">{project.desc}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-medium"
              >
                View Project
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold mb-6"
        >
          Contact
        </motion.h2>

        <p className="text-slate-400 mb-8">
          Let’s work together. Reach out to me via WhatsApp or Email.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://wa.me/2349128499618"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-500 transition font-medium"
          >
            <MessageCircle />
            09128499618
          </a>

          <a
            href="mailto:usidemewilliams69@gmail.com"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition font-medium"
          >
            <Mail />
            usidemewilliams69@gmail.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 text-slate-500 text-sm">
        © {new Date().getFullYear()} Usideme Williams. All rights reserved.
      </footer>
    </div>
  );
}
