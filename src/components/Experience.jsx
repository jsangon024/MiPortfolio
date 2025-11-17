export default function Experience({ lang }) {
  const jobs = [
    {
      year: "2023–2024",
      es: "Comercial Teleoperador de Atención Residencial en Foundever Spain",
      en: "Residential Customer Service Agent — Foundever Spain"
    },
    {
      year: "2021–2022",
      es: "Ayudante de camarero en el Bar Médano en La Antilla",
      en: "Waiter Assistant — Bar Médano"
    },
    {
      year: "2019",
      es: "Personal de cocina en Itsu, Reino Unido",
      en: "Kitchen Staff — Itsu, UK"
    },
    {
      year: "2018",
      es: "Camarero en Nando’s, Reino Unido",
      en: "Waiter — Nando’s, UK"
    }
  ];

  return (
    <section className="p-6 bg-neutral-800 rounded-xl shadow-lg border border-neutral-700">
      <h2 className="text-2xl font-semibold mb-4 text-white">
        {lang === "es" ? "Experiencia Laboral" : "Work Experience"}
      </h2>
      <div className="space-y-4 text-neutral-300">
        {jobs.map((job, idx) => (
          <div key={idx} className="p-4 bg-neutral-700 rounded-lg border border-neutral-600 shadow-sm">
            <p className="font-semibold text-white">{job.year}</p>
            <p>{lang === "es" ? job.es : job.en}</p>
          </div>
        ))}
      </div>
    </section>
  );
}



