import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-start pt-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-extrabold mb-4 animate-float"
      >
        Hi, I'm <span className="text-(--accent)">Omolola</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-lg md:text-2xl max-w-xl opacity-80 mb-6"
      >
        A Frontend Developer dedicated to building fast, intuitive, and visually
        stunning digital experiences that bring ideas to life.{" "}
      </motion.p>

      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="inline-block px-6 py-3 bg-(--accent) text-(--primary-dark) font-semibold rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition"
      >
        View My Work
      </motion.a>
    </section>
  );
}
