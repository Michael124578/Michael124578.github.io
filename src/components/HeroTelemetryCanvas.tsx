import { useEffect, useRef } from 'react';

interface HeroTelemetryCanvasProps {
  theme: 'dark' | 'light';
  onNodeClick?: (label: string) => void;
  onNodeHover?: (label: string | null) => void;
}

interface Node3D {
  x: number;
  y: number;
  z: number;
  ring: number;
  label?: string;
}

export function HeroTelemetryCanvas({ theme, onNodeClick, onNodeHover }: HeroTelemetryCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onNodeClickRef = useRef(onNodeClick);
  const onNodeHoverRef = useRef(onNodeHover);
  onNodeClickRef.current = onNodeClick;
  onNodeHoverRef.current = onNodeHover;

  const projectedLabelsRef = useRef<{ label: string; px: number; py: number; z: number }[]>([]);
  const interactionRef = useRef({
    hoverX: 0,
    hoverY: 0,
    targetHoverX: 0,
    targetHoverY: 0,
    dragRotY: 0,
    dragRotX: 0,
    velY: 0,
    velX: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    downX: 0,
    downY: 0,
    hoveredLabel: null as string | null,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let isInView = true;
    let width = 0;
    let height = 0;

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isInView = entry.isIntersecting;
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(canvas);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const nodes: Node3D[] = [];
    const latSteps = 6;
    const lonSteps = 10;
    const radius = 148;

    const labels: Record<string, string> = {
      '1-2': 'ROS2',
      '2-5': 'JETSON AGX',
      '3-8': 'OLLAMA LLM',
      '4-1': 'SPARK / DATA',
      '2-9': 'PYTORCH AI',
      '4-6': 'YOLO CV',
    };

    for (let i = 1; i < latSteps; i++) {
      const phi = (i / latSteps) * Math.PI;
      for (let j = 0; j < lonSteps; j++) {
        const theta = (j / lonSteps) * Math.PI * 2;
        nodes.push({
          x: radius * Math.sin(phi) * Math.cos(theta),
          y: radius * Math.cos(phi),
          z: radius * Math.sin(phi) * Math.sin(theta),
          ring: i,
          label: labels[`${i}-${j}`],
        });
      }
    }

    const satellites = [
      { orbitR: 184, speed: 0.48, phase: 0.4, tilt: 0.35, color: 'accent' },
      { orbitR: 196, speed: -0.34, phase: 2.3, tilt: -0.5, color: 'cyan' },
      { orbitR: 170, speed: 0.28, phase: 4.1, tilt: 0.85, color: 'emerald' },
    ];

    const findHitNode = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;
      let best: { label: string; dist: number } | null = null;
      for (const node of projectedLabelsRef.current) {
        if (node.z <= -30) continue;
        // Hit box covers the dot and its right-hand text label
        const dx = mx - (node.px + 24);
        const dy = my - node.py;
        const dist = Math.hypot(dx * 0.65, dy);
        if (dist < 26 && (!best || dist < best.dist)) {
          best = { label: node.label, dist };
        }
      }
      return best?.label ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      const state = interactionRef.current;
      state.isDragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.downX = e.clientX;
      state.downY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const state = interactionRef.current;
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      state.targetHoverX = Math.max(-1, Math.min(1, nx));
      state.targetHoverY = Math.max(-1, Math.min(1, ny));

      if (state.isDragging) {
        const dx = e.clientX - state.lastX;
        const dy = e.clientY - state.lastY;
        state.lastX = e.clientX;
        state.lastY = e.clientY;
        state.velY = -dx * 0.009;
        state.velX = -dy * 0.009;
        state.dragRotY += state.velY;
        state.dragRotX = Math.max(-1.1, Math.min(1.1, state.dragRotX + state.velX));
      } else {
        const hit = findHitNode(e.clientX, e.clientY);
        if (state.hoveredLabel !== hit) {
          state.hoveredLabel = hit;
          onNodeHoverRef.current?.(hit);
        }
        canvas.style.cursor = hit ? 'pointer' : 'grab';
      }
    };

    const onPointerLeave = () => {
      const state = interactionRef.current;
      if (state.hoveredLabel !== null) {
        state.hoveredLabel = null;
        onNodeHoverRef.current?.(null);
      }
      canvas.style.cursor = 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      const state = interactionRef.current;
      if (state.isDragging) {
        const moved = Math.hypot(e.clientX - state.downX, e.clientY - state.downY);
        state.isDragging = false;
        try {
          canvas.releasePointerCapture(e.pointerId);
        } catch {
          // Ignore if capture already released
        }
        if (moved < 6) {
          const hit = findHitNode(e.clientX, e.clientY);
          if (hit && onNodeClickRef.current) {
            onNodeClickRef.current(hit);
          }
        }
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    let t = 0;
    const render = () => {
      if (!isInView) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const state = interactionRef.current;
      if (!prefersReducedMotion) {
        t += 0.0055;
      }

      if (!state.isDragging) {
        state.dragRotY += state.velY;
        state.dragRotX = Math.max(-1.1, Math.min(1.1, state.dragRotX + state.velX));
        state.velY *= 0.94;
        state.velX *= 0.94;
      }

      state.hoverX += (state.targetHoverX - state.hoverX) * 0.05;
      state.hoverY += (state.targetHoverY - state.hoverY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scaleFactor = Math.min(width, height) / 430;
      const fov = 460;

      const isDark = theme === 'dark';
      const lineBase = isDark ? '255, 255, 255' : '15, 23, 42';
      const accentHex = isDark ? '#FF5A1F' : '#D9430D';
      const cyanHex = isDark ? '#22D3EE' : '#0284C7';
      const emeraldHex = isDark ? '#10B981' : '#059669';

      // Subtle concentric radar crosshair rings
      ctx.save();
      ctx.strokeStyle = `rgba(${lineBase}, ${isDark ? 0.06 : 0.08})`;
      ctx.lineWidth = 1;
      for (const r of [90, 150, 204]) {
        ctx.beginPath();
        ctx.arc(cx, cy, r * scaleFactor, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(cx - 216 * scaleFactor, cy);
      ctx.lineTo(cx + 216 * scaleFactor, cy);
      ctx.moveTo(cx, cy - 216 * scaleFactor);
      ctx.lineTo(cx, cy + 216 * scaleFactor);
      ctx.stroke();
      ctx.restore();

      const rotY = t + state.dragRotY + state.hoverX * 0.35;
      const rotX = 0.28 + state.dragRotX + state.hoverY * 0.25;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const project = (x: number, y: number, z: number) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const perspective = fov / (fov + z2 + 90);
        return {
          px: cx + x1 * perspective * scaleFactor,
          py: cy + y2 * perspective * scaleFactor,
          z: z2,
          scale: perspective,
        };
      };

      const projected = nodes.map((n) => ({ ...n, ...project(n.x, n.y, n.z) }));

      // Mesh connections
      ctx.lineWidth = 0.85;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        const ringIdx = Math.floor(i / lonSteps);
        const colIdx = i % lonSteps;
        const nextCol = ringIdx * lonSteps + ((colIdx + 1) % lonSteps);
        const b = projected[nextCol];

        const depthAlpha =
          Math.max(0.04, ((a.z + b.z) / 2 + radius) / (radius * 2.2)) *
          (isDark ? 0.24 : 0.2);
        ctx.strokeStyle = `rgba(${lineBase}, ${depthAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();

        if (ringIdx < latSteps - 2) {
          const below = projected[(ringIdx + 1) * lonSteps + colIdx];
          if (below) {
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(below.px, below.py);
            ctx.stroke();
          }
        }
      }

      // Nodes & telemetry labels
      const nextProjectedLabels: { label: string; px: number; py: number; z: number }[] = [];
      for (const p of projected) {
        const frontness = Math.max(0.15, (p.z + radius) / (radius * 2));
        if (p.label) {
          nextProjectedLabels.push({ label: p.label, px: p.px, py: p.py, z: p.z });
          const isHovered = state.hoveredLabel === p.label && p.z > -30;
          const nodeColor = p.ring % 2 === 0 ? accentHex : cyanHex;
          ctx.fillStyle = nodeColor;
          ctx.globalAlpha = isHovered ? 1 : Math.min(1, frontness + 0.25);

          if (isHovered) {
            ctx.beginPath();
            ctx.arc(p.px, p.py, 8.5 * p.scale, 0, Math.PI * 2);
            ctx.strokeStyle = nodeColor;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(p.px, p.py, (isHovered ? 5.2 : 3.6) * p.scale, 0, Math.PI * 2);
          ctx.fill();

          if (p.z > -30) {
            ctx.font = `${isHovered ? '700' : '500'} ${Math.round((isHovered ? 11 : 10) * scaleFactor)}px "JetBrains Mono", monospace`;
            ctx.fillStyle = isHovered
              ? nodeColor
              : isDark
                ? 'rgba(244, 245, 247, 0.9)'
                : 'rgba(15, 19, 26, 0.88)';
            ctx.fillText(isHovered ? `${p.label} ↗` : p.label, p.px + 8, p.py + 3);
          }
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = `rgba(${lineBase}, ${(frontness * 0.45).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.px, p.py, 1.45 * p.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      projectedLabelsRef.current = nextProjectedLabels;

      // Orbiting telemetry satellites
      for (const sat of satellites) {
        const angle = t * sat.speed * 2.2 + sat.phase;
        const sx = sat.orbitR * Math.cos(angle);
        const sy = sat.orbitR * Math.sin(angle) * Math.sin(sat.tilt);
        const sz = sat.orbitR * Math.sin(angle) * Math.cos(sat.tilt);
        const sp = project(sx, sy, sz);

        const col =
          sat.color === 'accent' ? accentHex : sat.color === 'cyan' ? cyanHex : emeraldHex;

        ctx.save();
        ctx.strokeStyle = col;
        ctx.globalAlpha = isDark ? 0.18 : 0.22;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        for (let step = 0; step <= 48; step++) {
          const a = (step / 48) * Math.PI * 2;
          const ox = sat.orbitR * Math.cos(a);
          const oy = sat.orbitR * Math.sin(a) * Math.sin(sat.tilt);
          const oz = sat.orbitR * Math.sin(a) * Math.cos(sat.tilt);
          const op = project(ox, oy, oz);
          if (step === 0) ctx.moveTo(op.px, op.py);
          else ctx.lineTo(op.px, op.py);
        }
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(sp.px, sp.py, 4.2 * sp.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none touch-none"
      aria-label="Interactive draggable 3D telemetry visualization of AI, Robotics, and Embedded Systems"
    />
  );
}
