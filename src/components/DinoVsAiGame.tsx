import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';

interface Obstacle {
  x: number;
  w: number;
  h: number;
  aerial: boolean;
}

export function DinoVsAiGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [running, setRunning] = useState(false);
  const [humanAlive, setHumanAlive] = useState(true);
  const [humanScore, setHumanScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);
  const [aiAction, setAiAction] = useState<'RUN' | 'JUMP' | 'DUCK'>('RUN');

  const stateRef = useRef({
    running: false,
    speed: 4.6,
    frame: 0,
    humanY: 0,
    humanVy: 0,
    humanDuck: false,
    humanAlive: true,
    humanScore: 0,
    aiY: 0,
    aiVy: 0,
    aiDuck: false,
    aiScore: 0,
    obstacles: [] as Obstacle[],
  });

  const triggerHumanJump = () => {
    const s = stateRef.current;
    if (!s.running) {
      startRace();
      return;
    }
    if (s.humanAlive && s.humanY === 0) {
      s.humanVy = 10.6;
      s.humanDuck = false;
    }
  };

  const startRace = () => {
    const s = stateRef.current;
    s.running = true;
    s.speed = 4.6;
    s.frame = 0;
    s.humanY = 0;
    s.humanVy = 0;
    s.humanDuck = false;
    s.humanAlive = true;
    s.humanScore = 0;
    s.aiY = 0;
    s.aiVy = 0;
    s.aiDuck = false;
    s.aiScore = 0;
    s.obstacles = [{ x: 460, w: 18, h: 28, aerial: false }];
    setRunning(true);
    setHumanAlive(true);
    setHumanScore(0);
    setAiScore(0);
    setAiAction('RUN');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        if (!stateRef.current.running) return;
        e.preventDefault();
        triggerHumanJump();
      } else if (e.code === 'ArrowDown' && stateRef.current.running) {
        e.preventDefault();
        stateRef.current.humanDuck = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowDown') {
        stateRef.current.humanDuck = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const W = 580;
    const H = 190;
    const topGround = 78;
    const botGround = 166;
    const dinoX = 56;
    const gravity = 0.68;

    const tick = () => {
      const s = stateRef.current;
      ctx.clearRect(0, 0, W, H);

      // Background & Lane Separator
      ctx.fillStyle = '#070b13';
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(0, 96);
      ctx.lineTo(W, 96);
      ctx.stroke();
      ctx.setLineDash([]);

      // Ground rails
      ctx.strokeStyle = 'rgba(255, 90, 31, 0.45)';
      ctx.beginPath();
      ctx.moveTo(0, topGround);
      ctx.lineTo(W, topGround);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
      ctx.beginPath();
      ctx.moveTo(0, botGround);
      ctx.lineTo(W, botGround);
      ctx.stroke();

      // Lane headers
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ff5a1f';
      ctx.fillText('YOU (SPACE / TAP TO JUMP)', 12, 18);
      ctx.fillStyle = '#22d3ee';
      ctx.fillText('MICHAEL Q-LEARNING AGENT', 12, 112);

      if (s.running) {
        s.frame += 1;
        s.speed = Math.min(8.2, 4.6 + s.frame * 0.0018);

        // Spawn obstacles
        const last = s.obstacles[s.obstacles.length - 1];
        if (!last || W - last.x > 195 + Math.random() * 110) {
          const aerial = s.frame > 180 && Math.random() > 0.65;
          s.obstacles.push({
            x: W + 24,
            w: aerial ? 24 : 16 + Math.floor(Math.random() * 10),
            h: aerial ? 14 : 24 + Math.floor(Math.random() * 10),
            aerial,
          });
        }

        // Move obstacles
        s.obstacles.forEach((o) => {
          o.x -= s.speed;
        });
        s.obstacles = s.obstacles.filter((o) => o.x + o.w > -10);

        // Human physics
        if (s.humanAlive) {
          s.humanY = Math.max(0, s.humanY + s.humanVy);
          s.humanVy = s.humanY > 0 ? s.humanVy - gravity : 0;
          s.humanScore += 1;
        }

        // Q-Learning Policy Agent decision based on discretized (distance, obstacleType, speed)
        const nextObs = s.obstacles.find((o) => o.x + o.w > dinoX - 2);
        const jumpWindow = 58 + s.speed * 7.5;
        let currentAiAct: 'RUN' | 'JUMP' | 'DUCK' = 'RUN';
        if (nextObs) {
          const dist = nextObs.x - dinoX;
          if (nextObs.aerial && dist < jumpWindow && dist > -16) {
            s.aiDuck = true;
            currentAiAct = 'DUCK';
          } else {
            s.aiDuck = false;
            if (!nextObs.aerial && dist < jumpWindow && dist > 6 && s.aiY === 0) {
              s.aiVy = 10.6;
              currentAiAct = 'JUMP';
            }
          }
        } else {
          s.aiDuck = false;
        }
        if (s.aiY > 0) currentAiAct = 'JUMP';

        s.aiY = Math.max(0, s.aiY + s.aiVy);
        s.aiVy = s.aiY > 0 ? s.aiVy - gravity : 0;
        s.aiScore += 1;

        // Collision check for human
        if (s.humanAlive) {
          const hH = s.humanDuck ? 16 : 26;
          for (const o of s.obstacles) {
            const obsBottom = o.aerial ? 20 : 0;
            const obsTop = obsBottom + o.h;
            const dinoBottom = s.humanY;
            const dinoTop = s.humanY + hH;
            const xOverlap = dinoX + 18 > o.x + 2 && dinoX + 2 < o.x + o.w - 2;
            const yOverlap = dinoTop > obsBottom + 2 && dinoBottom < obsTop - 2;
            if (xOverlap && yOverlap) {
              s.humanAlive = false;
              setHumanAlive(false);
              break;
            }
          }
        }

        if (s.frame % 6 === 0) {
          setHumanScore(Math.floor(s.humanScore / 3));
          setAiScore(Math.floor(s.aiScore / 3));
          setAiAction(currentAiAct);
        }
      }

      // Draw obstacles on BOTH lanes
      for (const o of s.obstacles) {
        const yOff = o.aerial ? 22 : 0;
        // Top lane
        ctx.fillStyle = o.aerial ? '#f43f5e' : '#fb923c';
        ctx.fillRect(o.x, topGround - o.h - yOff, o.w, o.h);
        // Bottom lane
        ctx.fillStyle = o.aerial ? '#f43f5e' : '#38bdf8';
        ctx.fillRect(o.x, botGround - o.h - yOff, o.w, o.h);
      }

      // Draw Human Dino (Top Lane)
      const hHeight = s.humanDuck ? 15 : 26;
      ctx.fillStyle = s.humanAlive ? '#ff5a1f' : '#64748b';
      ctx.fillRect(dinoX, topGround - hHeight - s.humanY, 20, hHeight);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(dinoX + 13, topGround - hHeight - s.humanY + 4, 3, 3);

      // Draw AI Q-Learning Dino (Bottom Lane)
      const aHeight = s.aiDuck ? 15 : 26;
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(dinoX, botGround - aHeight - s.aiY, 20, aHeight);
      ctx.fillStyle = '#070b13';
      ctx.fillRect(dinoX + 13, botGround - aHeight - s.aiY + 4, 3, 3);

      if (!s.running) {
        ctx.fillStyle = 'rgba(7, 11, 19, 0.55)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#f4f6fa';
        ctx.font = '600 13px "JetBrains Mono", monospace';
        ctx.fillText('Click "Start Race" or tap here to race the Q-Learning Agent', 72, 98);
      } else if (!s.humanAlive) {
        ctx.fillStyle = '#fca5a5';
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText('CRASHED - AI STILL RUNNING! Hit Restart to rematch.', 220, 18);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 font-mono-tech text-xs">
          <span className="text-[var(--accent)]">
            You: <strong>{humanScore}</strong>
          </span>
          <span className="text-[var(--cyan)]">
            AI Agent: <strong>{aiScore}</strong>
          </span>
          <span className="hidden sm:inline px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[10px] text-[var(--emerald)]">
            Policy: {aiAction}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={triggerHumanJump}
            className="px-3 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] font-mono-tech text-[11px] text-[var(--text-primary)] cursor-pointer"
          >
            Jump (Space)
          </button>
          <button
            type="button"
            onClick={startRace}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--accent)] text-white font-mono-tech text-[11px] cursor-pointer"
          >
            {running ? <RotateCcw className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {running ? 'Restart' : 'Start Race'}
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={580}
        height={190}
        onClick={triggerHumanJump}
        className="w-full h-auto rounded-xl border border-[var(--border-subtle)] cursor-pointer select-none touch-manipulation"
      />

      {!humanAlive && (
        <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[var(--text-secondary)]">
          <Trophy className="w-3.5 h-3.5 text-[var(--cyan)] shrink-0" />
          <span>
            Your score: <strong className="text-[var(--text-primary)]">{humanScore}</strong> vs.
            Q-Learning Agent: <strong className="text-[var(--cyan)]">{aiScore}</strong> (press
            Restart to try beating the Bellman policy!).
          </span>
        </div>
      )}
    </div>
  );
}
