export default function Education({ lang }) {
  const studies = [
    {
      year: "2022",
      es: "Formación Profesional de Grado Superior en Anatomía Patológica y Citodiagnóstico",
      en: "Higher Vocational Training in Pathological Anatomy and Cytodiagnosis"
    },
    {
      year: "2020",
      es: "Formación Profesional de Grado Superior en Técnico de Laboratorio Clínico y Biomédico",
      en: "Higher Vocational Training in Clinical and Biomedical Laboratory"
    },
    {
      year: "2022",
      es: "Detección, identificación, tratamientos y protección frente al COVID-19",
      en: "Detection, identification, treatments and protection against COVID-19"
    },
    {
      year: "2022",
      es: "Liderazgo, Organización del trabajo en equipo y solución de problemas",
      en: "Leadership, teamwork organization and problem solving"
    },
    {
      year: "2022",
      es: "Seguridad en el laboratorio",
      en: "Laboratory safety"
    },
    {
      year: "2021",
      es: "Técnicas de prevención de riesgos laborales para el personal sanitario",
      en: "Occupational risk prevention techniques for healthcare staff"
    },
    {
      year: "2020",
      es: "Detección y prevención de enfermedades nosocomiales",
      en: "Detection and prevention of nosocomial infections"
    },
    {
      year: "2016",
      es: "Bachillerato de Ciencias Modalidad Bilingüe",
      en: "Science Baccalaureate (Bilingual Program)"
    }
  ];

  return (
    <section className="p-6 bg-neutral-800 rounded-xl shadow-lg border border-neutral-700">
      <h2 className="text-2xl font-semibold mb-4 text-white">
        {lang === "es" ? "Formación" : "Education"}
      </h2>
      <div className="space-y-4 text-neutral-300">
        {studies.map((s, idx) => (
          <div
            key={idx}
            className="p-4 bg-neutral-700 rounded-lg border border-neutral-600 shadow-sm"
          >
            <p className="font-semibold text-white">{s.year}</p>
            <p>{lang === "es" ? s.es : s.en}</p>
          </div>
        ))}
      </div>
    </section>
  );
}




