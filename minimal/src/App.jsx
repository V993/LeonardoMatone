import Sidebar from './components/Sidebar';
import { About, Research, Experience, Education } from './components/Sections';
import Projects from './components/Projects';

const BITS = '0100110010011010'.repeat(12);

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <About />
        <Research />
        <Experience />
        <Education />
        <Projects />
        <footer className="footer">
          <div className="bits" aria-hidden="true">{BITS}</div>
        </footer>
      </main>
    </div>
  );
}
