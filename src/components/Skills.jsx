export default function Skills() {
  const skills = [
    "Alta capacidad de aprendizaje y adaptación",
    "Trabajo en equipo",
    "Proactividad y actitud positiva",
    "Capacidad de comunicación"
  ];

  return (
    <section className="my-12 mx-4 md:mx-20">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Habilidades Personales</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((skill, index) => (
          <div key={index} className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 rounded-xl p-4 shadow-md text-center font-semibold hover:scale-105 transition transform">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

