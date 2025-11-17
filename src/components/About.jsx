export default function About({ lang }) {
  return (
    <section className="p-6 bg-neutral-800 rounded-xl shadow-lg border border-neutral-700">
      <h2 className="text-2xl font-semibold mb-3 text-white">
        {lang === "es" ? "Sobre mí" : "About Me"}
      </h2>

      <p className="text-neutral-300 leading-relaxed">
        {lang === "es"
          ? "Hola, soy Jaime, un profesional con formación en técnicas en distintos campos, con experiencia en atención al cliente y trabajo en equipo. Me apasiona aprender y adaptarme a nuevos entornos, siempre con una actitud proactiva y positiva. Hablo español, inglés y portugués, y busco oportunidades para crecer y aportar valor en entornos dinámicos, combinando habilidades técnicas y capacidad de comunicación."
          : "Hello, I'm Jaime, a professional trained in techniques across different fields, with experience in customer service and teamwork. I’m passionate about learning and adapting to new environments, always with a proactive and positive attitude. I speak Spanish, English, and Portuguese, and I’m looking for opportunities to grow and add value in dynamic settings, combining technical skills with strong communication abilities."}
      </p>
    </section>
  );
}

