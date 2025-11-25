import { motion } from "framer-motion";

const projects = [
  { name: "Project One", description: "Eye Care Foundation", link: "https://love-foundation.vercel.app/" },
  { name: "Project Two", description: "Lounge Menu", link: "https://real-lounge.vercel.app/" },
  { name: "Project Two", description: "Real Estate", link: "https://my-estate-ixgg.vercel.app/" },
  { name: "Project Two", description: "Hospital Dashbard", link: "https://admin-dashboard-xi-liart-80.vercel.app" },
  { name: "Project Two", description: "Interior Designer's Website", link: "https://buildwisely.co.uk/" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="text-4xl font-bold mb-8">Projects</motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <motion.a
            key={p.name}
            href={p.link}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 border rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition bg-white/5 dark:bg-black/10 backdrop-blur-xl"
          >
            <h3 className="font-bold text-2xl mb-2">{p.name}</h3>
            <p className="opacity-80">{p.description}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
