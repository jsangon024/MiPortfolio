export default function Experience() {
  const jobs = [
    { year: "2023-2024", role: "Comercial Teleoperador de Atención Residencial en Foundever Spain" },
    { year: "2020-2023", role: "Ayudante de camarero en el Bar Médano en La Antilla" },
    { year: "2019", role: "Personal de cocina en Itsu, Reino Unido" },
    { year: "2018", role: "Camarero en Nando’s, Reino Unido" }
  ];

  return (
    <section className="my-12 mx-4 md:mx-20">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Experiencia Laboral</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {jobs.map((job, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <p className="text-blue-500 font-semibold">{job.year}</p>
            <p className="text-gray-700 mt-2">{job.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

