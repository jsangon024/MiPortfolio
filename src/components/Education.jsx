export default function Education() {
  const studies = [
    { year: "2022", course: "Formación Profesional de Grado Superior en Anatomía Patológica y Citodiagnóstico" },
    { year: "2020", course: "Formación Profesional de Grado Superior en Técnico de Laboratorio Clínico y Biomédico" },
    { year: "2016", course: "Bachillerato de Ciencias Modalidad Bilingüe" }
  ];

  return (
    <section className="my-12 mx-4 md:mx-20">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Formación Académica</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {studies.map((s, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-4 hover:shadow-2xl transition">
            <p className="text-blue-500 font-semibold">{s.year}</p>
            <p className="text-gray-700 mt-1">{s.course}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


