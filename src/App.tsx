import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceAndEducation } from './components/ExperienceAndEducation';
import { SkillsMatrix } from './components/SkillsMatrix';
import { BeyondEngineering } from './components/BeyondEngineering';
import { ContactSection } from './components/ContactSection';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { CommandTerminal } from './components/CommandTerminal';
import { ScrollTelemetry } from './components/ScrollTelemetry';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('mk-portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState<{
    topic: string;
    message: string;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('mk-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % PROJECTS.length
        : (idx - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  };

  const handleDiscussProject = (project: ProjectItem) => {
    const topic =
      project.category === 'ai-robotics'
        ? 'AI / Robotics Collaboration'
        : 'Full-Stack / Embedded Project';
    setContactPrefill({
      topic,
      message: `Hi Michael, I was impressed by your architecture on "${project.title}" (${project.impactMetric}). I'd love to discuss it further!`,
      nonce: Date.now(),
    });
    setSelectedProject(null);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <ScrollTelemetry />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main>
        <Hero theme={theme} onOpenTerminal={() => setTerminalOpen(true)} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceAndEducation />
        <SkillsMatrix onSelectProject={setSelectedProject} />
        <BeyondEngineering />
        <ContactSection
          onOpenTerminal={() => setTerminalOpen(true)}
          prefill={contactPrefill}
        />
      </main>

      <ProjectDossierModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
        onDiscussProject={handleDiscussProject}
      />

      <CommandTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleTheme={toggleTheme}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default App;
