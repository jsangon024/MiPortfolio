export default function Languages() {
  const languages = [
    { lang: "Español", level: "Nativo", icon: "🇪🇸" },
    { lang: "Inglés", level: "Avanzado (B2 certificado desde 2016)", icon: "🇬🇧" },
    { lang: "Portugués", level: "Intermedio (B1 certificado desde 2015)", icon: "🇵🇹" }
  ];

  return (
    <section className="my-12 mx-4 md:mx-20">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Idiomas</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {languages.map((l, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-4 flex items-center space-x-3 hover:shadow-2xl transition">
            <span className="text-3xl">{l.icon}</span>
            <div>
              <p className="text-blue-500 font-semibold">{l.lang}</p>
              <p className="text-gray-700">{l.level}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


