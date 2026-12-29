import { useState } from 'react';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Unlock,
  Search,
  Sparkles,
  Radar,
  ScanLine,
  Sliders,
  Database,
} from 'lucide-react';
import { DinoVsAiGame } from './DinoVsAiGame';

interface ProjectLiveDemoProps {
  projectId: string;
}

export function ProjectLiveDemo({ projectId }: ProjectLiveDemoProps) {
  return (
    <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
        <div className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
          </span>
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent)]">
            Interactive Engineering Lab
          </span>
        </div>
        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
          Live Hands-On Simulation
        </span>
      </div>

      {projectId === 'asu-roar-rover' && <RoverLab />}
      {projectId === 'waii-plus' && <WaiiLab />}
      {projectId === 'distributed-ai-inference' && <DistributedLlmLab />}
      {projectId === 'dual-ecu-door-locker' && <DualEcuLockerLab />}
      {projectId === 'license-plate-recognition' && <PlateRecognitionLab />}
      {projectId === 'chrome-dino-rl' && <DinoRlLab />}
      {projectId === 'library-management-java' && <JavaLmsLab />}

      <p className="pt-2 border-t border-[var(--border-subtle)] font-mono-tech text-[10px] text-[var(--text-muted)]">
        Interactive architecture simulation modeling the deployed system behavior &amp; telemetry.
      </p>
    </div>
  );
}

/* 1. ROAR Autonomous Rover - Interactive 2D Terrain & Waypoint Pathing Lab */
function RoverLab() {
  const [target, setTarget] = useState<[number, number]>([4, 0]);
  const [hazards, setHazards] = useState<string[]>(['1-2', '2-2', '3-1']);
  const rover: [number, number] = [0, 4];

  const dist = Math.abs(target[0] - rover[0]) + Math.abs(target[1] - rover[1]);
  const heading = Math.round(
    (Math.atan2(rover[1] - target[1], target[0] - rover[0]) * 180) / Math.PI
  );
  const gpuLoad = Math.min(92, 34 + hazards.length * 11 + dist * 3);

  const handleCellClick = (x: number, y: number) => {
    const key = `${x}-${y}`;
    if ((x === rover[0] && y === rover[1]) || hazards.includes(key)) return;
    setTarget([x, y]);
  };

  const toggleExtraHazard = () => {
    setHazards((prev) =>
      prev.includes('2-3') ? prev.filter((k) => k !== '2-3') : [...prev, '2-3']
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
      {/* Interactive 5x5 Terrain Map */}
      <div className="sm:col-span-5 space-y-2">
        <div className="grid grid-cols-5 gap-1 p-2 rounded-xl bg-black/40 border border-[var(--border-subtle)]">
          {Array.from({ length: 25 }).map((_, i) => {
            const x = i % 5;
            const y = Math.floor(i / 5);
            const key = `${x}-${y}`;
            const isRover = x === rover[0] && y === rover[1];
            const isTarget = x === target[0] && y === target[1];
            const isHazard = hazards.includes(key);
            const isOnPath =
              !isRover &&
              !isTarget &&
              !isHazard &&
              ((x === target[0] && y > Math.min(rover[1], target[1]) && y < Math.max(rover[1], target[1])) ||
                (y === rover[1] && x > Math.min(rover[0], target[0]) && x <= Math.max(rover[0], target[0])));

            return (
              <button
                key={key}
                type="button"
                onClick={() => handleCellClick(x, y)}
                title={isHazard ? 'Rock Obstacle' : isRover ? 'ROAR Rover' : `Set waypoint (${x},${y})`}
                className={`aspect-square rounded-md font-mono-tech text-[9px] flex items-center justify-center border transition-all ${
                  isRover
                    ? 'bg-[var(--accent)] border-[var(--accent)] text-white font-bold'
                    : isTarget
                      ? 'bg-[var(--cyan)]/25 border-[var(--cyan)] text-[var(--cyan)] font-bold'
                      : isHazard
                        ? 'bg-red-500/20 border-red-500/40 text-red-400 cursor-not-allowed'
                        : isOnPath
                          ? 'bg-[var(--emerald-soft)] border-[var(--emerald)]/40 text-[var(--emerald)] cursor-pointer'
                          : 'bg-[var(--bg-card)] border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-[var(--text-muted)] cursor-pointer'
                }`}
              >
                {isRover ? 'RVR' : isTarget ? 'WP' : isHazard ? 'X' : isOnPath ? '·' : ''}
              </button>
            );
          })}
        </div>
        <p className="font-mono-tech text-[10px] text-[var(--text-muted)] text-center">
          Click any open grid cell to move GPS waypoint
        </p>
      </div>

      {/* Live Jetson Telemetry */}
      <div className="sm:col-span-7 space-y-3">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
            <div className="font-mono-tech text-[9px] text-[var(--text-muted)]">DISTANCE</div>
            <div className="font-mono-tech text-xs font-bold text-[var(--text-primary)] mt-0.5">
              {(dist * 2.4).toFixed(1)}m
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
            <div className="font-mono-tech text-[9px] text-[var(--text-muted)]">HEADING</div>
            <div className="font-mono-tech text-xs font-bold text-[var(--cyan)] mt-0.5">
              {heading}°
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
            <div className="font-mono-tech text-[9px] text-[var(--text-muted)]">JETSON GPU</div>
            <div className="font-mono-tech text-xs font-bold text-[var(--emerald)] mt-0.5">
              {gpuLoad}%
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-black/35 border border-[var(--border-subtle)] font-mono-tech text-[11px] text-[var(--text-secondary)] flex items-start gap-2">
          <Radar className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
          <span>
            [ROS2 /nav2] Target ({target[0]},{target[1]}) locked. Avoiding {hazards.length} LiDAR
            boulders via Dockerized Jetson AGX Xavier stack.
          </span>
        </div>

        <button
          type="button"
          onClick={toggleExtraHazard}
          className="px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] font-mono-tech text-[11px] text-[var(--text-primary)] cursor-pointer"
        >
          {hazards.includes('2-3') ? 'Clear Injected Boulder' : 'Inject Dynamic Hazard'}
        </button>
      </div>
    </div>
  );
}

/* 2. WAII Plus - Interactive Student Safety Scenario Lab */
function WaiiLab() {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const scenarios = [
    {
      q: 'Scenario 1/2: You notice sparks near a classroom electrical outlet. First safe action?',
      options: [
        'Pour water over the outlet to cool it down',
        'Keep distance, cut main power if safe, and alert a supervisor',
        'Plug another device in to test the circuit',
      ],
      correct: 1,
    },
    {
      q: 'Scenario 2/2: A gas odor is detected in the school science lab. Best immediate step?',
      options: [
        'Open windows, avoid switches/sparks, and evacuate calmly',
        'Turn on exhaust fans and light a match to inspect',
        'Close all doors and stay inside',
      ],
      correct: 0,
    },
  ];

  const current = scenarios[step];

  const pick = (idx: number) => {
    if (choice !== null) return;
    setChoice(idx);
    if (idx === current.correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (step < scenarios.length - 1) {
      setStep((s) => s + 1);
      setChoice(null);
    } else {
      setStep(0);
      setChoice(null);
      setScore(0);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px]">
        <span className="text-[var(--cyan)]">BEHEIRA STUDENT SAFETY MODULE</span>
        <span className="text-[var(--emerald)]">SCORE: {score} / {scenarios.length}</span>
      </div>
      <p className="text-xs font-medium text-[var(--text-primary)]">{current.q}</p>
      <div className="space-y-1.5">
        {current.options.map((opt, idx) => {
          const isSelected = choice === idx;
          const isCorrect = idx === current.correct;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => pick(idx)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                choice !== null && isCorrect
                  ? 'bg-[var(--emerald-soft)] border-[var(--emerald)] text-[var(--text-primary)]'
                  : isSelected
                    ? 'bg-red-500/15 border-red-500/50 text-[var(--text-primary)]'
                    : 'bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span>{opt}</span>
              {choice !== null && isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-[var(--emerald)] shrink-0" />
              )}
              {isSelected && !isCorrect && (
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
      {choice !== null && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
            {choice === current.correct
              ? 'Verified safe response - part of the React curriculum reaching 1.7M+ students.'
              : 'Highlighted green option shows the verified Rashpetco safety protocol.'}
          </span>
          <button
            type="button"
            onClick={next}
            className="px-3 py-1 rounded-lg bg-[var(--accent)] text-white font-mono-tech text-[11px] cursor-pointer"
          >
            {step < scenarios.length - 1 ? 'Next Scenario' : 'Restart Lab'}
          </button>
        </div>
      )}
    </div>
  );
}

/* 3. Distributed AI Inference - Interactive Cluster Throughput & Worker Scaling Lab */
function DistributedLlmLab() {
  const [workers, setWorkers] = useState(3);
  const [batchSize, setBatchSize] = useState<'small' | 'medium' | 'heavy'>('medium');
  const [dispatchCount, setDispatchCount] = useState(1);

  const batchTokens = batchSize === 'small' ? 400 : batchSize === 'medium' ? 1200 : 2800;
  const perWorkerTokSec = 42;
  const totalThroughput = Math.round(workers * perWorkerTokSec * (workers === 1 ? 1 : 0.94));
  const latencySec = (batchTokens / totalThroughput).toFixed(2);
  const speedup = (totalThroughput / perWorkerTokSec).toFixed(2);

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 font-mono-tech text-xs text-[var(--text-primary)]">
          <Sliders className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>Ollama Workers: <strong>{workers}</strong></span>
          <input
            type="range"
            min={1}
            max={4}
            value={workers}
            onChange={(e) => setWorkers(Number(e.target.value))}
            className="w-24 accent-[var(--accent)] cursor-pointer"
          />
        </label>

        <div className="flex items-center gap-1.5">
          {(['small', 'medium', 'heavy'] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBatchSize(b)}
              className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] uppercase border cursor-pointer ${
                batchSize === b
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                  : 'bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {b}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setDispatchCount((c) => c + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--cyan-soft)] border border-[var(--cyan)]/40 text-[var(--cyan)] font-mono-tech text-[10px] cursor-pointer"
          >
            <Play className="w-3 h-3" />
            Run #{dispatchCount}
          </button>
        </div>
      </div>

      {/* Live Worker Node Utilization Bars */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((id) => {
          const active = id <= workers;
          const load = active ? Math.min(98, 55 + ((dispatchCount * 13 + id * 17) % 40)) : 0;
          return (
            <div
              key={id}
              className={`p-2.5 rounded-xl border transition-all ${
                active
                  ? 'bg-[var(--bg-card)] border-[var(--accent-border)]'
                  : 'bg-[var(--bg-card)]/40 border-[var(--border-subtle)] opacity-50'
              }`}
            >
              <div className="flex items-center justify-between font-mono-tech text-[10px]">
                <span className="text-[var(--text-primary)] font-semibold">Node #{id}</span>
                <span className={active ? 'text-[var(--emerald)]' : 'text-[var(--text-muted)]'}>
                  {active ? `${load}%` : 'OFF'}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden mt-2">
                <div
                  style={{ width: `${load}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--cyan)] transition-all duration-300"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center font-mono-tech">
        <div className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
          <div className="text-[9px] text-[var(--text-muted)]">THROUGHPUT</div>
          <div className="text-xs font-bold text-[var(--text-primary)]">{totalThroughput} tok/s</div>
        </div>
        <div className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
          <div className="text-[9px] text-[var(--text-muted)]">BATCH LATENCY</div>
          <div className="text-xs font-bold text-[var(--cyan)]">{latencySec}s</div>
        </div>
        <div className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
          <div className="text-[9px] text-[var(--text-muted)]">CLUSTER SPEEDUP</div>
          <div className="text-xs font-bold text-[var(--emerald)]">{speedup}x</div>
        </div>
      </div>
    </div>
  );
}

/* 4. Dual-ECU Door Locker - Keypad + UART Bitstream & FreeRTOS Timing Lab */
function DualEcuLockerLab() {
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

  const hexBytes = pin
    .split('')
    .map((d) => `0x3${d}`)
    .join(' ');

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
      <div className="sm:col-span-5 space-y-2">
        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-black/40 border border-[var(--border-subtle)] font-mono-tech text-xs">
          <span className="text-[var(--text-muted)]">PIN (1234):</span>
          <span className="text-[var(--text-primary)] tracking-widest font-bold">
            {pin.padEnd(4, '•')}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d) => (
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

      <div className="sm:col-span-7 p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
            {status === 'unlocked' ? (
              <Unlock className="w-4 h-4 text-[var(--emerald)]" />
            ) : (
              <Lock className={`w-4 h-4 ${status === 'alarm' ? 'text-red-400' : 'text-[var(--accent)]'}`} />
            )}
            {status === 'unlocked'
              ? 'CTRL ECU: MOTOR UNLOCKED'
              : status === 'alarm'
                ? 'CTRL ECU: TAMPER ALARM IRQ'
                : 'IDLE (FreeRTOS READY)'}
          </span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>

        {/* UART Frame Readout */}
        <div className="px-2.5 py-2 rounded-lg bg-black/35 border border-[var(--border-subtle)] font-mono-tech text-[10px] text-[var(--cyan)]">
          UART TX: 0xAA {hexBytes || '0x00 0x00 0x00 0x00'} 0x7F
        </div>

        {/* FreeRTOS Task Pipeline */}
        <div className="grid grid-cols-4 gap-1 font-mono-tech text-[9px] text-center">
          {[
            { label: 'HMI_ISR', active: pin.length > 0 },
            { label: 'UART_RX', active: pin.length === 4 },
            { label: 'AUTH_TSK', active: pin.length === 4 },
            { label: status === 'alarm' ? 'BUZZER' : 'ACTUATE', active: status !== 'locked' },
          ].map((t) => (
            <div
              key={t.label}
              className={`py-1.5 rounded border ${
                t.active
                  ? status === 'alarm' && t.label === 'BUZZER'
                    ? 'bg-red-500/20 border-red-400 text-red-300'
                    : 'bg-[var(--emerald-soft)] border-[var(--emerald)]/40 text-[var(--emerald)]'
                  : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              {t.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 5. License Plate Recognition - Visual YOLO + OpenCV Computer Vision Lab */
function PlateRecognitionLab() {
  const [stage, setStage] = useState<number>(1);
  const [threshold, setThreshold] = useState<number>(0.82);

  const stages = ['1. Raw Frame', '2. YOLO BBox', '3. OpenCV Edges', '4. Deskew + OCR'];
  const modelConf = 0.96;
  const detected = modelConf >= threshold;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {stages.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStage(idx)}
              className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] border cursor-pointer transition-colors ${
                stage === idx
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                  : 'bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 font-mono-tech text-[10px] text-[var(--text-secondary)]">
          <span>Conf Thresh: {threshold.toFixed(2)}</span>
          <input
            type="range"
            min={0.5}
            max={0.99}
            step={0.01}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-20 accent-[var(--cyan)] cursor-pointer"
          />
        </label>
      </div>

      {/* Live Visual CV Viewport */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-6 h-28 rounded-xl bg-black/50 border border-[var(--border-subtle)] flex items-center justify-center relative overflow-hidden">
          <div
            className={`px-4 py-2 rounded font-mono-tech font-bold text-base tracking-widest transition-all duration-300 border-2 ${
              stage === 2
                ? 'bg-black text-white border-white -skew-x-12 -rotate-3'
                : stage === 3
                  ? 'bg-white text-slate-950 border-[var(--emerald)] scale-105'
                  : 'bg-slate-200 text-slate-900 border-slate-400 -skew-x-12 -rotate-6'
            }`}
          >
            EG 8429 AI
          </div>

          {stage >= 1 && stage <= 2 && detected && (
            <div className="absolute inset-x-12 inset-y-5 border-2 border-[var(--emerald)] rounded pointer-events-none">
              <span className="absolute -top-4 left-0 bg-[var(--emerald)] text-black font-mono-tech text-[9px] font-bold px-1.5 py-0.5 rounded-t">
                PLATE {modelConf.toFixed(2)}
              </span>
            </div>
          )}
        </div>

        <div className="sm:col-span-6 p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
            <ScanLine className="w-3.5 h-3.5 text-[var(--cyan)]" />
            <span>{stages[stage]}</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {!detected
              ? `Threshold (${threshold.toFixed(2)}) exceeds model confidence (${modelConf}). Lower threshold to lock plate ROI.`
              : stage === 0
                ? 'Unconstrained vehicle capture with perspective skew and ambient shadow glare.'
                : stage === 1
                  ? 'Custom YOLO detector locks plate bounding box at 0.96 confidence.'
                  : stage === 2
                    ? 'Adaptive thresholding & contour extraction isolate crisp high-contrast characters.'
                    : '4-point homography deskews plate flat -> Decoded Output: EG 8429 AI (98.4% OCR).'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* 6. Chrome Dino RL - Playable Human vs. Q-Learning Race + Policy Lab */
function DinoRlLab() {
  const [mode, setMode] = useState<'race' | 'policy'>('race');
  const [episodes, setEpisodes] = useState(650);
  const [obstacle, setObstacle] = useState<'cactus' | 'bird'>('cactus');

  const progress = episodes / 1000;
  const score = Math.round(110 + progress * progress * 2450);
  const epsilon = Math.max(0.05, Number((0.85 - progress * 0.8).toFixed(2)));

  const qJump = obstacle === 'cactus' ? Math.round(45 + progress * 52) : Math.round(25 - progress * 15);
  const qDuck = obstacle === 'bird' ? Math.round(40 + progress * 56) : Math.round(20 - progress * 12);
  const bestAction = qJump >= qDuck ? 'JUMP' : 'DUCK';

  return (
    <div className="space-y-3">
      <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
        <button
          type="button"
          onClick={() => setMode('race')}
          className={`px-3 py-1 rounded-lg font-mono-tech text-[10px] transition-colors cursor-pointer ${
            mode === 'race'
              ? 'bg-[var(--accent)] text-white'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Play vs. Q-Learning AI
        </button>
        <button
          type="button"
          onClick={() => setMode('policy')}
          className={`px-3 py-1 rounded-lg font-mono-tech text-[10px] transition-colors cursor-pointer ${
            mode === 'policy'
              ? 'bg-[var(--accent)] text-white'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Policy &amp; Reward Curve
        </button>
      </div>

      {mode === 'race' ? (
        <DinoVsAiGame />
      ) : (
      <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--text-primary)]">
          <span>Episodes: <strong>{episodes}</strong></span>
          <input
            type="range"
            min={50}
            max={1000}
            step={50}
            value={episodes}
            onChange={(e) => setEpisodes(Number(e.target.value))}
            className="w-28 accent-[var(--accent)] cursor-pointer"
          />
        </label>

        <div className="flex items-center gap-1.5">
          {(['cactus', 'bird'] as const).map((obs) => (
            <button
              key={obs}
              type="button"
              onClick={() => setObstacle(obs)}
              className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] uppercase border cursor-pointer ${
                obstacle === obs
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                  : 'bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {obs === 'cactus' ? 'Ground Cactus' : 'Aerial Bird'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        {/* SVG Reward Convergence Curve */}
        <div className="sm:col-span-6 p-2.5 rounded-xl bg-black/35 border border-[var(--border-subtle)]">
          <div className="flex justify-between font-mono-tech text-[9px] text-[var(--text-muted)] mb-1">
            <span>REWARD CURVE</span>
            <span className="text-[var(--emerald)]">Score {score} · ε={epsilon}</span>
          </div>
          <svg viewBox="0 0 200 60" className="w-full h-14 overflow-visible">
            <path
              d="M 4 54 Q 65 50, 120 26 T 196 6"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle
              cx={4 + progress * 192}
              cy={54 - progress * progress * 48}
              r="4.5"
              fill="var(--accent)"
            />
          </svg>
        </div>

        {/* Live Q-Value Policy Bars */}
        <div className="sm:col-span-6 p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-2 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between text-[var(--text-primary)]">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[var(--accent)]" />
              Policy Decision:
            </span>
            <span className="px-2 py-0.5 rounded bg-[var(--emerald-soft)] text-[var(--emerald)] font-bold">
              {bestAction}
            </span>
          </div>
          <div className="space-y-1.5">
            <div>
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Q(s, JUMP)</span>
                <span>{qJump}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                <div style={{ width: `${qJump}%` }} className="h-full bg-[var(--accent)]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Q(s, DUCK)</span>
                <span>{qDuck}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                <div style={{ width: `${qDuck}%` }} className="h-full bg-[var(--cyan)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
      )}
    </div>
  );
}

/* 7. Java LMS - Interactive Indexed Catalog & Lookup Complexity Lab */
function JavaLmsLab() {
  const [query, setQuery] = useState('');
  const [indexed, setIndexed] = useState(true);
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
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter catalog (e.g. Data, ISBN-101)..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
          />
        </div>
        <button
          type="button"
          onClick={() => setIndexed((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono-tech text-[10px] cursor-pointer ${
            indexed
              ? 'bg-[var(--emerald-soft)] border-[var(--emerald)]/40 text-[var(--emerald)]'
              : 'bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          <Database className="w-3 h-3" />
          {indexed ? 'Indexed O(1) · 0.4ms' : 'Linear Scan O(n) · 4.8ms'}
        </button>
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
    </div>
  );
}
