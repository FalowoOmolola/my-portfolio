import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold mb-8"
      >
        About Me
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-lg leading-relaxed max-w-3xl"
      >
        I’m a Frontend Developer with a strong eye for clean layouts, modern UI
        design, and intuitive user flows. I enjoy refining small details,
        improving user experience, and building interfaces that feel smooth,
        responsive, and visually consistent.{" "}
      </motion.p>
    </section>
  );
}
