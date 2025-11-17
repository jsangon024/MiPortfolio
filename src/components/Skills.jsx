export default function Skills({ lang }) {
  const skills = [
    {
      es: "Alta capacidad de aprendizaje y adaptación",
      en: "High ability to learn and adapt"
    },
    {
      es: "Trabajo en equipo",
      en: "Teamwork"
    },
    {
      es: "Proactividad y actitud positiva",
      en: "Proactive mindset and positive attitude"
    },
    {
      es: "Capacidad de comunicación",
      en: "Strong communication skills"
    }
  ];

  return (
    <section className="p-6 bg-neutral-800 rounded-xl shadow-lg border border-neutral-700">
      <h2 className="text-2xl font-semibold mb-4 text-white">
        {lang === "es" ? "Habilidades Personales" : "Personal Skills"}
      </h2>
      <ul className="grid md:grid-cols-2 gap-4 text-neutral-300">
        {skills.map((s, idx) => (
          <li
            key={idx}
            className="p-4 bg-neutral-700 rounded-lg border border-neutral-600 shadow-sm"
          >
            {lang === "es" ? s.es : s.en}
          </li>
        ))}
      </ul>
    </section>
  );
}



