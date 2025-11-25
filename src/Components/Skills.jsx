import { motion } from "framer-motion";

const skills = ["React", "TailwindCSS", "JavaScript", "HTML", "CSS", "Wordpress"];

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="text-4xl font-bold mb-8">Skills</motion.h2>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill, i) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="px-5 py-2 border rounded-xl shadow hover:bg-(--accent) hover:text-(--primary-dark)] transition"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
