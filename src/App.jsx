import { useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Languages from "./components/Languages";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";

function App() {
  const [lang, setLang] = useState("es");

  const toggleLanguage = () => {
    setLang(lang === "es" ? "en" : "es");
  };

  return (
    <div className="min-h-screen text-neutral-200 p-8 relative z-10">
      {/* Botón de idioma */}
      <div className="flex justify-end mb-6">
        <button
          onClick={toggleLanguage}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 transition rounded-lg shadow"
        >
          {lang === "es" ? "English" : "Español"}
        </button>
      </div>

      {/* Contenido principal */}
      <div className="max-w-4xl mx-auto space-y-6">
        <Header />
        <About lang={lang} />
        <Languages lang={lang} />
        <Experience lang={lang} />
        <Skills lang={lang} />
        <Education lang={lang} />
      </div>
    </div>
  );
}

export default App;



