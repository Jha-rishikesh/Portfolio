import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-slate-900 min-h-screen font-sans text-slate-100 overflow-x-hidden">
      <Navbar />
      <main id="home">
        <Hero />
      </main>
      <About />
      <Projects />
      <Contact />
      
      {/* Simple Footer */}
      <footer className="bg-slate-950 py-6 text-center border-t border-slate-800">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Rishikesh. Built with React & Tailwind.
        </p>
      </footer>
    </div>
  )
}

export default App;