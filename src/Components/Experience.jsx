const experiences = [
  { role: "Frontend Developer Intern", company: "Toltem International Limited", duration: "June 2025 - Octoober 2025" },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <h2 className="text-4xl font-bold mb-8">Experience</h2>
      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <div key={i} className="p-5 border-l-4 border-(--accent)] bg-white/5 dark:bg-black/10 rounded transition hover:translate-x-1 hover:shadow-md">
            <h3 className="font-bold text-xl">{exp.role}</h3>
            <p className="opacity-80 text-sm">{exp.company} • {exp.duration}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
