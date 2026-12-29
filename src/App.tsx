import { lazy, Suspense, useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero, type RecruiterLens } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceAndEducation } from './components/ExperienceAndEducation';
import { SkillsMatrix } from './components/SkillsMatrix';
import { BeyondEngineering } from './components/BeyondEngineering';
import { ContactSection } from './components/ContactSection';
import { ScrollTelemetry } from './components/ScrollTelemetry';
import { IntroSplash } from './components/IntroSplash';
import { TechMarquee } from './components/TechMarquee';
import { WhatIDoStrip } from './components/WhatIDoStrip';

const ProjectDossierModal = lazy(() =>
  import('./components/ProjectDossierModal').then((m) => ({ default: m.ProjectDossierModal }))
);
const CommandTerminal = lazy(() =>
  import('./components/CommandTerminal').then((m) => ({ default: m.CommandTerminal }))
);
const PortfolioAssistant = lazy(() =>
  import('./components/PortfolioAssistant').then((m) => ({ default: m.PortfolioAssistant }))
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);
const RoleFitModal = lazy(() =>
  import('./components/RoleFitModal').then((m) => ({ default: m.RoleFitModal }))
);

function parseInitialLens(): RecruiterLens {
  if (typeof window === 'undefined') return 'ai-data';
  const param = new URLSearchParams(window.location.search).get('lens');
  if (param === 'ai-data' || param === 'fullstack' || param === 'robotics') {
    return param;
  }
  return 'ai-data';
}

function parseInitialProject(): ProjectItem | null {
  if (typeof window === 'undefined') return null;
  const pid = new URLSearchParams(window.location.search).get('project');
  if (!pid) return null;
  return PROJECTS.find((p) => p.id === pid) ?? null;
}

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('mk-portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(parseInitialProject);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [roleFitOpen, setRoleFitOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('resume') === '1';
  });
  const [lens, setLens] = useState<RecruiterLens>(parseInitialLens);
  const [forcedSkill, setForcedSkill] = useState<string | null>(null);
  const [contactPrefill, setContactPrefill] = useState<{
    topic: string;
    message: string;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('mk-portfolio-theme', theme);
  }, [theme]);

  // Keep URL query params cleanly synced for shareable deep links (?lens= & ?project=)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (lens !== 'ai-data') params.set('lens', lens);
    else params.delete('lens');

    if (selectedProject) params.set('project', selectedProject.id);
    else params.delete('project');

    if (resumeOpen) params.set('resume', '1');
    else params.delete('resume');

    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }, [lens, selectedProject, resumeOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }
      if (e.key === '`' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        const isEditable =
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.isContentEditable);
        if (!isEditable) {
          e.preventDefault();
          setTerminalOpen((prev) => !prev);
        }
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

  const handleDraftTailoredEmail = (topic: string, message: string) => {
    setContactPrefill({
      topic,
      message,
      nonce: Date.now(),
    });
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleMeshNodeClick = (label: string) => {
    const projectMap: Record<string, string> = {
      ROS2: 'asu-roar-rover',
      'JETSON AGX': 'asu-roar-rover',
      'OLLAMA LLM': 'distributed-ai-inference',
      'YOLO CV': 'license-plate-recognition',
    };
    const pid = projectMap[label];
    if (pid) {
      const proj = PROJECTS.find((p) => p.id === pid);
      if (proj) {
        setSelectedProject(proj);
        return;
      }
    }
    if (label === 'SPARK / DATA') {
      document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (label === 'PYTORCH AI') {
      setForcedSkill('PyTorch');
      document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen portfolio-backdrop text-[var(--text-primary)]">
      <IntroSplash />

      <div className="portfolio-main-shell">
        <ScrollTelemetry />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <Hero
            theme={theme}
            lens={lens}
            onChangeLens={setLens}
            onMeshNodeClick={handleMeshNodeClick}
          />
          <TechMarquee />
          <WhatIDoStrip onSelectProject={setSelectedProject} />
          <ProjectsSection lens={lens} onSelectProject={setSelectedProject} />
          <ExperienceAndEducation />
          <SkillsMatrix
            lens={lens}
            forcedSkill={forcedSkill}
            onSelectProject={setSelectedProject}
            onOpenRoleFit={() => setRoleFitOpen(true)}
          />
          <BeyondEngineering />
          <ContactSection
            onOpenTerminal={() => setTerminalOpen(true)}
            onOpenResume={() => setResumeOpen(true)}
            prefill={contactPrefill}
          />
        </main>

        <Suspense fallback={null}>
          <PortfolioAssistant onSelectProject={setSelectedProject} />
        </Suspense>
      </div>

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectDossierModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onNavigate={handleNavigateProject}
            onDiscussProject={handleDiscussProject}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {terminalOpen && (
          <CommandTerminal
            isOpen={terminalOpen}
            onClose={() => setTerminalOpen(false)}
            onToggleTheme={toggleTheme}
            onSelectProject={setSelectedProject}
            onOpenResume={() => setResumeOpen(true)}
            onOpenRoleFit={() => setRoleFitOpen(true)}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {resumeOpen && (
          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {roleFitOpen && (
          <RoleFitModal
            isOpen={roleFitOpen}
            onClose={() => setRoleFitOpen(false)}
            onSelectProject={setSelectedProject}
            onDraftTailoredEmail={handleDraftTailoredEmail}
          />
        )}
      </Suspense>
    </div>
  );
}

export default App;
