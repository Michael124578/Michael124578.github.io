import { useState } from 'react';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Unlock,
  Cpu,
  Search,
  Sparkles,
  Radar,
  ScanLine,
} from 'lucide-react';

interface ProjectLiveDemoProps {
  projectId: string;
}

export function ProjectLiveDemo({ projectId }: ProjectLiveDemoProps) {
  return (
    <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-secondary)]/70 p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
          </span>
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent)]">
            Interactive Live Demo
          </span>
        </div>
        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
          Simulated Execution Environment
        </span>
      </div>

      {projectId === 'asu-roar-rover' && <RoverDemo />}
      {projectId === 'waii-plus' && <WaiiDemo />}
      {projectId === 'distributed-ai-inference' && <DistributedLlmDemo />}
      {projectId === 'dual-ecu-door-locker' && <DualEcuLockerDemo />}
      {projectId === 'license-plate-recognition' && <PlateRecognitionDemo />}
      {projectId === 'chrome-dino-rl' && <DinoRlDemo />}
      {projectId === 'library-management-java' && <JavaLmsDemo />}
    </div>
  );
}

function RoverDemo() {
  const [mode, setMode] = useState<'waypoint' | 'hazard' | 'sample'>('waypoint');
  const configs = {
    waypoint: {
      status: 'AUTONOMOUS NAV ACTIVE',
      vel: '0.84 m/s',
      lidar: 'Clear (14.2m)',
      jetson: '42% GPU · 58°C',
      log: '[ROS2 /nav2] Waypoint #4 locked -> publishing /cmd_vel via Dockerized Jetson AGX Xavier.',
    },
    hazard: {
      status: 'OBSTACLE REROUTING',
      vel: '0.25 m/s',
      lidar: 'Boulder @ 1.8m',
      jetson: '76% GPU · 64°C',
      log: '[SLAM /costmap] Stereo depth flagged rocky trench -> computing safe 32° bypass trajectory.',
    },
    sample: {
      status: 'ARM KINEMATICS LOCKED',
      vel: '0.00 m/s',
      lidar: 'Target @ 0.45m',
      jetson: '51% GPU · 60°C',
      log: '[ECU /arm_ctrl] Inverse kinematics converged -> executing precision soil collection sequence.',
    },
  };
  const c = configs[mode];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(['waypoint', 'hazard', 'sample'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg font-mono-tech text-xs border transition-colors cursor-pointer ${
              mode === m
                ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                : 'bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {m === 'waypoint' ? 'Waypoint Nav' : m === 'hazard' ? 'Inject Hazard' : 'Arm Sample'}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
          <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">VELOCITY</div>
          <div className="font-mono-tech text-xs font-semibold text-[var(--text-primary)] mt-0.5">{c.vel}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
          <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">LIDAR</div>
          <div className="font-mono-tech text-xs font-semibold text-[var(--cyan)] mt-0.5">{c.lidar}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
          <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">JETSON AGX</div>
          <div className="font-mono-tech text-xs font-semibold text-[var(--emerald)] mt-0.5">{c.jetson}</div>
        </div>
      </div>
      <div className="p-3 rounded-xl bg-black/35 border border-[var(--border-subtle)] font-mono-tech text-[11px] text-[var(--text-secondary)] flex items-start gap-2">
        <Radar className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
        <span>
          <strong className="text-[var(--text-primary)]">{c.status}:</strong> {c.log}
        </span>
      </div>
    </div>
  );
}

function WaiiDemo() {
  const [choice, setChoice] = useState<number | null>(null);
  const options = [
    'Use water to extinguish an electrical panel fire',
    'Cut power safely & alert an adult / use a Class C extinguisher',
    'Open all windows and ignore the smoke',
  ];

  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-[var(--text-primary)]">
        Student Safety Module Preview: You spot sparks near a classroom electrical socket. What is the safest first step?
      </p>
      <div className="space-y-2">
        {options.map((opt, idx) => {
          const isSelected = choice === idx;
          const isCorrect = idx === 1;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setChoice(idx)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                isSelected
                  ? isCorrect
                    ? 'bg-[var(--emerald-soft)] border-[var(--emerald)] text-[var(--text-primary)]'
                    : 'bg-red-500/15 border-red-500/50 text-[var(--text-primary)]'
                  : 'bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span>{opt}</span>
              {isSelected && (isCorrect ? <CheckCircle2 className="w-4 h-4 text-[var(--emerald)] shrink-0" /> : <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />)}
            </button>
          );
        })}
      </div>
      {choice !== null && (
        <p className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
          {choice === 1
            ? '✓ Correct! Interactive scenario logged — part of the accessible React curriculum reaching 1.7M+ Beheira students.'
            : '× Try again: Never use water on electrical hazards. Select option 2 to see the verified safety protocol.'}
        </p>
      )}
    </div>
  );
}

function DistributedLlmDemo() {
  const [activeWorker, setActiveWorker] = useState<number>(1);
  const [promptIdx, setPromptIdx] = useState<number>(0);
  const prompts = [
    'Summarize 50k Spark job logs for anomalies',
    'Classify vehicle telemetry batch #402',
    'Generate SQL KPI report from HDFS table',
  ];

  const dispatch = () => {
    setActiveWorker((prev) => (prev % 3) + 1);
    setPromptIdx((prev) => (prev + 1) % prompts.length);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-xs text-[var(--text-primary)] truncate">
          Payload: &quot;{prompts[promptIdx]}&quot;
        </span>
        <button
          type="button"
          onClick={dispatch}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-white font-mono-tech text-xs cursor-pointer hover:brightness-110"
        >
          <Play className="w-3 h-3" />
          Dispatch Inference
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((w) => {
          const busy = activeWorker === w;
          return (
            <div
              key={w}
              className={`p-3 rounded-xl border transition-all ${
                busy
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)]'
                  : 'bg-[var(--bg-card)] border-[var(--border-subtle)]'
              }`}
            >
              <div className="flex items-center justify-between font-mono-tech text-[10px]">
                <span className="text-[var(--text-primary)] font-semibold">Worker #{w}</span>
                <span className={busy ? 'text-[var(--accent)]' : 'text-[var(--emerald)]'}>
                  {busy ? 'RUNNING' : 'IDLE'}
                </span>
              </div>
              <div className="font-mono-tech text-[10px] text-[var(--text-muted)] mt-1">
                Docker · Ollama · {busy ? '48 tok/s' : '0 tok/s'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DualEcuLockerDemo() {
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState<'locked' | 'unlocked' | 'alarm'>('locked');

  const press = (digit: string) => {
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 4) {
      setStatus(next === '1234' ? 'unlocked' : 'alarm');
    }
  };

  const reset = () => {
    setPin('');
    setStatus('locked');
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
      <div className="space-y-2">
        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-black/40 border border-[var(--border-subtle)] font-mono-tech text-xs">
          <span className="text-[var(--text-muted)]">HMI PIN (try 1234):</span>
          <span className="text-[var(--text-primary)] tracking-widest">
            {pin.padEnd(4, '•')}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {['1', '2', '3', '4', '9'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => press(d)}
              className="py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] font-mono-tech text-xs text-[var(--text-primary)] cursor-pointer"
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-2">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
            {status === 'unlocked' ? (
              <Unlock className="w-4 h-4 text-[var(--emerald)]" />
            ) : (
              <Lock className={`w-4 h-4 ${status === 'alarm' ? 'text-red-400' : 'text-[var(--accent)]'}`} />
            )}
            {status === 'unlocked' ? 'CONTROL ECU: UNLOCKED' : status === 'alarm' ? 'TAMPER ALARM IRQ' : 'LOCKED (FreeRTOS)'}
          </span>
          <button
            type="button"
            onClick={reset}
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            aria-label="Reset keypad"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
        <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
          UART Frame: {pin.length === 4 ? `[TX 0xA5 → CTRL_ECU → ${status.toUpperCase()}]` : 'Awaiting 4-digit PIN frame...'}
        </p>
      </div>
    </div>
  );
}

function PlateRecognitionDemo() {
  const [stage, setStage] = useState<number>(0);
  const stages = [
    { name: '1. Raw Frame', badge: '1080p RGB', desc: 'Unconstrained street capture with 18° skew and shadow glare.' },
    { name: '2. YOLO Detect', badge: 'Conf 0.96', desc: 'Custom YOLO isolates plate ROI bounding box [x:412, y:284, w:196, h:62].' },
    { name: '3. OpenCV Warp', badge: 'Homography', desc: 'Adaptive thresholding + 4-point perspective transform deskews plate.' },
    { name: '4. Decoded Plate', badge: 'EG · 8429 AI', desc: 'Clean segmented characters extracted with 98.4% OCR confidence.' },
  ];
  const current = stages[stage];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {stages.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setStage(idx)}
            className={`px-2.5 py-1.5 rounded-lg font-mono-tech text-[11px] border cursor-pointer transition-colors ${
              stage === idx
                ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                : 'bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
            <ScanLine className="w-4 h-4 text-[var(--cyan)]" />
            {current.name}
          </div>
          <p className="text-xs text-[var(--text-secondary)]">{current.desc}</p>
        </div>
        <span className="px-3 py-1.5 rounded-lg bg-[var(--cyan-soft)] border border-[var(--cyan)]/35 font-mono-tech text-xs font-bold text-[var(--cyan)]">
          {current.badge}
        </span>
      </div>
    </div>
  );
}

function DinoRlDemo() {
  const [episodes, setEpisodes] = useState(50);
  const scores: Record<number, { score: number; eps: string; policy: string }> = {
    50: { score: 185, eps: '0.62', policy: 'Exploring jump timing — occasional collisions on fast cacti.' },
    250: { score: 740, eps: '0.24', policy: 'Learned distance-velocity Q-table — clears ground obstacles reliably.' },
    1000: { score: 2480, eps: '0.05', policy: 'Converged optimal Bellman policy — handles high-speed pterodactyls & ducking.' },
  };
  const s = scores[episodes];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {[50, 250, 1000].map((ep) => (
            <button
              key={ep}
              type="button"
              onClick={() => setEpisodes(ep)}
              className={`px-3 py-1.5 rounded-lg font-mono-tech text-xs border cursor-pointer ${
                episodes === ep
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                  : 'bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              Ep {ep}
            </button>
          ))}
        </div>
        <div className="font-mono-tech text-xs text-[var(--emerald)] flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5" />
          Score: <strong>{s.score}</strong> · ε={s.eps}
        </div>
      </div>
      <p className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">Policy State:</strong> {s.policy}
      </p>
    </div>
  );
}

function JavaLmsDemo() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([
    { id: 'ISBN-101', title: 'Deep Learning (Goodfellow)', available: true },
    { id: 'ISBN-204', title: 'Designing Data-Intensive Apps', available: true },
    { id: 'ISBN-309', title: 'Clean Architecture (Martin)', available: false },
  ]);

  const filtered = books.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.id.toLowerCase().includes(query.toLowerCase())
  );

  const toggle = (id: string) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, available: !b.available } : b))
    );
  };

  return (
    <div className="space-y-2.5">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search indexed catalog (e.g. Data, ISBN-101)..."
          className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
        />
      </div>
      <div className="space-y-1.5">
        {filtered.map((b) => (
          <div
            key={b.id}
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs"
          >
            <div className="min-w-0">
              <span className="font-mono-tech text-[10px] text-[var(--accent)] mr-2">{b.id}</span>
              <span className="text-[var(--text-primary)]">{b.title}</span>
            </div>
            <button
              type="button"
              onClick={() => toggle(b.id)}
              className={`px-2.5 py-1 rounded-md font-mono-tech text-[10px] cursor-pointer shrink-0 ${
                b.available
                  ? 'bg-[var(--emerald-soft)] text-[var(--emerald)]'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
              }`}
            >
              {b.available ? 'Borrow' : 'Return'}
            </button>
          </div>
        ))}
      </div>
      <div className="font-mono-tech text-[10px] text-[var(--text-muted)] flex items-center gap-1.5">
        <Cpu className="w-3 h-3 text-[var(--cyan)]" />
        DAO Indexed Lookup: 0.4ms simulated latency · Strict OOP Service Core
      </div>
    </div>
  );
}
