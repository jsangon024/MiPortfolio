import './index.css';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Languages from './components/Languages';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 font-sans">
      <Header />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Languages />
      <Contact />
    </div>
  );
}

export default App;

