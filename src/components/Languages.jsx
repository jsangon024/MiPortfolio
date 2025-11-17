export default function Languages({ lang }) {
  const languages = [
    { es: "Español", en: "Spanish", levelEs: "Nativo", levelEn: "Native", icon: "🇪🇸" },
    { es: "Inglés", en: "English", levelEs: "Avanzado (B2 desde 2016)", levelEn: "Advanced (B2 since 2016)", icon: "🇬🇧" },
    { es: "Portugués", en: "Portuguese", levelEs: "Intermedio (B1 desde 2015)", levelEn: "Intermediate (B1 since 2015)", icon: "🇵🇹" }
  ];

  return (
    <section className="p-6 bg-neutral-800 rounded-xl shadow-lg border border-neutral-700">
      <h2 className="text-2xl font-semibold mb-4 text-white">
        {lang === "es" ? "Idiomas" : "Languages"}
      </h2>
      <div className="grid md:grid-cols-2 gap-4 text-neutral-300">
        {languages.map((l, index) => (
          <div key={index} className="flex items-center space-x-3 p-4 bg-neutral-700 rounded-lg border border-neutral-600 shadow-sm">
            <span className="text-2xl">{l.icon}</span>
            <div>
              <p className="font-semibold text-white">{lang === "es" ? l.es : l.en}</p>
              <p className="text-sm">{lang === "es" ? l.levelEs : l.levelEn}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}



