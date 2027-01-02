import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface NodeSeed {
  u: number; // 0..1 across width
  v: number; // -0.5..0.5 across ribbon depth
  col: number;
  row: number;
  rand1: number;
  rand2: number;
  colorPick: 0 | 1 | 2 | 3; // 0=cyan, 1=blue, 2=white, 3=magenta
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function getPhaseLabel(p: number): string {
  if (p < 0.2) return 'hero-wave';
  if (p < 0.42) return 'about-split';
  if (p < 0.65) return 'skills-matrix';
  if (p < 0.86) return 'projects-network';
  return 'contact-convergence';
}

function createGlowSprite(r: number, g: number, b: number, size = 32): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.2, `rgba(${r}, ${g}, ${b}, 0.92)`);
  grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.28)`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

/**
 * Scroll-driven continuous visual journey rendered on a single fixed background canvas.
 *
 * CRITICAL BEHAVIOR:
 * - Does NOT run an endless background loop!
 * - RequestAnimationFrame ticks ONLY while smoothing toward a changed scroll position
 *   (or on resize), and immediately stops (`data-animation-state="idle"`) once settled.
 * - Progress `p ∈ [0, 1]` seamlessly morphs the visual across 5 chapters:
 *   1. Hero (0.00–0.20): Layered cyan -> white -> magenta flowing particle wave.
 *   2. About (0.20–0.42): Wave stretches, bends and splits into twin streams.
 *   3. Skills (0.42–0.65): Streams align into a structured technical grid / matrix.
 *   4. Projects (0.65–0.86): Lattice bends into rail-like network corridors & nodes.
 *   5. Contact (0.86–1.00): Everything converges into a calm horizon wave.
 */
export const ScrollWaveJourney: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const sprites = [
      createGlowSprite(200, 16, 46, 32),   // crimson #C8102E
      createGlowSprite(88, 0, 22, 32),     // burgundy #580016
      createGlowSprite(238, 238, 238, 36), // off-white #EEEEEE
      createGlowSprite(255, 48, 48, 32),   // signal red #FF3030
    ];

    let width = 1280;
    let height = 720;
    let isMobile = false;
    let cols = 60;
    let rows = 13;
    let nodes: NodeSeed[] = [];
    let dust: NodeSeed[] = [];

    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;
    let renderCount = 0;

    const buildSeeds = () => {
      const nextNodes: NodeSeed[] = [];
      for (let r = 0; r < rows; r++) {
        const v = rows > 1 ? r / (rows - 1) - 0.5 : 0;
        for (let c = 0; c < cols; c++) {
          const u = cols > 1 ? c / (cols - 1) : 0.5;
          const s1 = Math.sin((r * 73 + c * 31) * 12.9898) * 43758.5453;
          const rand1 = s1 - Math.floor(s1);
          const s2 = Math.sin((r * 19 + c * 97) * 78.233) * 43758.5453;
          const rand2 = s2 - Math.floor(s2);

          let colorPick: 0 | 1 | 2 | 3 = 0;
          const whiteDist = Math.abs(u - 0.5);
          if (whiteDist < 0.085) colorPick = 2;
          else if (u < 0.28) colorPick = 0;
          else if (u < 0.44) colorPick = rand1 > 0.42 ? 1 : 0;
          else if (u > 0.56 && u < 0.72) colorPick = rand1 > 0.55 ? 2 : 3;
          else colorPick = 3;

          nextNodes.push({ u, v, col: c, row: r, rand1, rand2, colorPick });
        }
      }
      nodes = nextNodes;

      const dustCount = isMobile ? 28 : width >= 1800 ? 72 : 52;
      const nextDust: NodeSeed[] = [];
      for (let i = 0; i < dustCount; i++) {
        const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
        const u = s1 - Math.floor(s1);
        const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
        const v = s2 - Math.floor(s2) - 0.5;
        const s3 = Math.sin(i * 419.2 + 71.9) * 43758.5453;
        const rand1 = s3 - Math.floor(s3);
        const colorPick: 0 | 1 | 2 | 3 = u < 0.36 ? 0 : u < 0.48 ? 1 : u > 0.62 ? 3 : 2;
        nextDust.push({ u, v, col: i, row: 0, rand1, rand2: u, colorPick });
      }
      dust = nextDust;
    };

    const readScrollProgress = (): number => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      return clamp01(window.scrollY / maxScroll);
    };

    const resize = () => {
      width = Math.max(300, Math.floor(window.innerWidth));
      height = Math.max(420, Math.floor(window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      isMobile = width < 640;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (width < 480) {
        cols = 34;
        rows = 8;
      } else if (width < 768) {
        cols = 44;
        rows = 10;
      } else if (width < 1280) {
        cols = 54;
        rows = 12;
      } else if (width < 1800) {
        cols = 64;
        rows = 13;
      } else {
        cols = 72;
        rows = 14;
      }

      buildSeeds();
    };

    /** Computes position for a node at normalized scroll progress `p`. */
    const computeNodePosition = (
      u: number,
      v: number,
      p: number,
    ): { x: number; y: number; alpha: number; size: number } => {
      // Smooth blend weights between the 5 visual stages
      const wSplit = smoothstep(0.11, 0.3, p) * (1 - smoothstep(0.41, 0.56, p));
      const wMatrix = smoothstep(0.37, 0.51, p) * (1 - smoothstep(0.62, 0.74, p));
      const wNetwork = smoothstep(0.6, 0.74, p) * (1 - smoothstep(0.84, 0.94, p));
      const wHorizon = smoothstep(0.83, 0.96, p);
      const wHero = Math.max(0, 1 - wSplit - wMatrix - wNetwork - wHorizon);

      const envelope = Math.sin(u * Math.PI);
      const rowWeight = Math.cos(v * Math.PI);
      const pinch = 0.28 + 0.72 * Math.pow(Math.abs(u - 0.5) * 2, 0.92);

      // Phase shift strictly driven by scroll progress p (no clock timer!)
      const scrollPhase = p * Math.PI * 5.2;

      // Stage 1: Signature Hero Particle Wave
      const heroAmp = Math.min(height * 0.17, 148);
      const heroX = -width * 0.05 + u * width * 1.1;
      const heroY =
        height * (isMobile ? 0.67 : 0.62) +
        (u - 0.5) * Math.min(height * -0.1, -66) +
        Math.sin(u * Math.PI * 2.7 - scrollPhase * 0.65 + v * 2.1) *
          heroAmp *
          (0.5 + 0.5 * envelope) *
          0.55 +
        Math.cos(u * Math.PI * 4.5 + scrollPhase * 0.4 - v * 3.0) *
          heroAmp *
          0.26 *
          pinch +
        v * height * (isMobile ? 0.24 : 0.33) * pinch;

      // Stage 2: About — Stretched & split twin harmonic streams framing left & right
      const branchSign = v >= 0 ? 1 : -1;
      const splitOffset = height * (isMobile ? 0.2 : 0.25) * branchSign * (0.45 + 0.55 * envelope);
      const splitX =
        u * width +
        Math.sin(v * 3.4 + p * 8) * (isMobile ? 16 : 38) * branchSign;
      const splitY =
        height * 0.52 +
        splitOffset +
        Math.sin(u * Math.PI * 2.2 - scrollPhase + branchSign * 1.2) *
          Math.min(height * 0.12, 92) +
        v * height * 0.14;

      // Stage 3: Skills — Structured Digital Lattice / Circuit Matrix
      const gridMarginX = isMobile ? width * 0.06 : width * 0.08;
      const gridMarginY = height * 0.17;
      const matrixX =
        gridMarginX +
        u * (width - gridMarginX * 2) +
        Math.sin(u * Math.PI * 2) * (wMatrix < 0.9 ? 14 : 0);
      const matrixY =
        gridMarginY +
        (v + 0.5) * (height - gridMarginY * 2) +
        Math.sin(u * Math.PI * 4 - scrollPhase * 0.35) * 6;

      // Stage 4: Projects — Sweeping rail-inspired orbital arcs & network corridors
      const arcBend = Math.sin(u * Math.PI * 1.5 - scrollPhase * 0.25);
      const netBand = Math.round((v + 0.5) * 3) / 3 - 0.5; // quantize into subtle corridors
      const netX = width * (0.02 + u * 0.96);
      const netY =
        height * 0.5 +
        netBand * height * 0.62 +
        arcBend * Math.min(height * 0.18, 128) * (v >= 0 ? 1 : -0.82) +
        (u - 0.5) * (v >= 0 ? -90 : 90);

      // Stage 5: Contact — Calm re-converged cyan-white-magenta horizon wave
      const horizonY =
        height * 0.72 +
        Math.sin(u * Math.PI * 2.3 - scrollPhase * 0.5 + v * 1.4) *
          Math.min(height * 0.1, 78) *
          (0.45 + 0.55 * envelope) +
        v * height * (isMobile ? 0.12 : 0.18) * (0.4 + 0.6 * envelope);
      const horizonX = -width * 0.04 + u * width * 1.08;

      const x = heroX * wHero + splitX * wSplit + matrixX * wMatrix + netX * wNetwork + horizonX * wHorizon;
      const y = heroY * wHero + splitY * wSplit + matrixY * wMatrix + netY * wNetwork + horizonY * wHorizon;

      // Keep background calm and architectural behind text-dense middle sections
      const sectionPresence =
        0.74 * wHero + 0.36 * wSplit + 0.32 * wMatrix + 0.36 * wNetwork + 0.62 * wHorizon;
      const centerLuma = Math.exp(-Math.pow((u - 0.5) / 0.16, 2));
      const baseAlpha = (0.14 + rowWeight * 0.4 + centerLuma * 0.28 * (wHero + wHorizon)) *
        (0.32 + envelope * 0.68) *
        sectionPresence;

      const size =
        (isMobile ? 4.6 : 5.8) *
        (0.62 + rowWeight * 0.48 + centerLuma * 0.24 * (wHero + wHorizon)) *
        (1 - 0.2 * wMatrix);

      return { x, y, alpha: Math.min(0.88, baseAlpha), size };
    };

    const drawFrame = (p: number) => {
      renderCount += 1;
      canvas.dataset.scrollProgress = p.toFixed(4);
      canvas.dataset.phase = getPhaseLabel(p);
      canvas.dataset.renderCount = String(renderCount);

      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);

      // Scroll-reactive atmospheric pools drifting smoothly across the canvas
      const poolShiftY = (p - 0.5) * height * 0.22;
      const heroGlowBoost = 1 - smoothstep(0.08, 0.34, p) * 0.42;
      const contactGlowBoost = smoothstep(0.78, 0.96, p) * 0.32;
      const glowScale = heroGlowBoost + contactGlowBoost;

      const leftPool = ctx.createRadialGradient(
        width * lerp(0.14, 0.08, Math.sin(p * Math.PI)),
        height * 0.56 - poolShiftY,
        0,
        width * 0.14,
        height * 0.56 - poolShiftY,
        width * 0.5,
      );
      leftPool.addColorStop(0, `rgba(200, 16, 46, ${(0.115 * glowScale).toFixed(3)})`);
      leftPool.addColorStop(0.55, `rgba(88, 0, 22, ${(0.065 * glowScale).toFixed(3)})`);
      leftPool.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = leftPool;
      ctx.fillRect(0, 0, width, height);

      const rightPool = ctx.createRadialGradient(
        width * lerp(0.86, 0.92, Math.sin(p * Math.PI)),
        height * 0.48 + poolShiftY,
        0,
        width * 0.86,
        height * 0.48 + poolShiftY,
        width * 0.44,
      );
      rightPool.addColorStop(0, `rgba(88, 0, 22, ${(0.14 * glowScale).toFixed(3)})`);
      rightPool.addColorStop(0.55, `rgba(200, 200, 200, ${(0.025 * glowScale).toFixed(3)})`);
      rightPool.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = rightPool;
      ctx.fillRect(0, 0, width, height);

      // Additive layer for optical filaments & scroll-morphed particles
      ctx.globalCompositeOperation = 'lighter';

      // Subtle connecting filaments following the morph across selected rows
      const lineStep = isMobile ? 3 : 3;
      const lineGrad = ctx.createLinearGradient(0, 0, width, 0);
      lineGrad.addColorStop(0, 'rgba(88, 0, 22, 0)');
      lineGrad.addColorStop(0.24, `rgba(200, 16, 46, ${(0.1 * glowScale).toFixed(3)})`);
      lineGrad.addColorStop(0.52, `rgba(238, 238, 238, ${(0.095 * glowScale).toFixed(3)})`);
      lineGrad.addColorStop(0.78, `rgba(255, 48, 48, ${(0.085 * glowScale).toFixed(3)})`);
      lineGrad.addColorStop(1, 'rgba(88, 0, 22, 0)');

      ctx.strokeStyle = lineGrad;
      for (let r = 0; r < rows; r += lineStep) {
        const v = rows > 1 ? r / (rows - 1) - 0.5 : 0;
        ctx.beginPath();
        const samples = isMobile ? 28 : 48;
        for (let s = 0; s <= samples; s++) {
          const u = s / samples;
          const pt = computeNodePosition(u, v, p);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.lineWidth = r === Math.floor(rows / 2) ? 1.25 : 0.78;
        ctx.stroke();
      }

      // Draw vertical technical grid connectors subtly during the Skills matrix stage
      const matrixPresence = smoothstep(0.38, 0.52, p) * (1 - smoothstep(0.62, 0.75, p));
      if (matrixPresence > 0.04) {
        ctx.strokeStyle = `rgba(200, 16, 46, ${(0.07 * matrixPresence).toFixed(3)})`;
        ctx.lineWidth = 0.75;
        const colStep = isMobile ? 6 : 6;
        for (let c = 0; c < cols; c += colStep) {
          const u = cols > 1 ? c / (cols - 1) : 0.5;
          const topPt = computeNodePosition(u, -0.5, p);
          const bottomPt = computeNodePosition(u, 0.5, p);
          ctx.beginPath();
          ctx.moveTo(topPt.x, topPt.y);
          ctx.lineTo(bottomPt.x, bottomPt.y);
          ctx.stroke();
        }
      }

      // Draw primary particles
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pt = computeNodePosition(n.u, n.v, p);
        if (pt.alpha < 0.035) continue;

        const sprite = sprites[n.colorPick];
        ctx.globalAlpha = pt.alpha * 0.78;
        ctx.drawImage(sprite, pt.x - pt.size * 0.5, pt.y - pt.size * 0.5, pt.size, pt.size);

        // Crisp micro pixel core for technical sharpness
        if (pt.alpha > 0.24 && (n.col + n.row) % 2 === 0) {
          ctx.globalAlpha = Math.min(0.85, pt.alpha * 0.92);
          ctx.fillStyle =
            n.colorPick === 0
              ? '#C8102E'
              : n.colorPick === 1
                ? '#580016'
                : n.colorPick === 3
                  ? '#FF3030'
                  : '#EEEEEE';
          const core = 1.15;
          ctx.fillRect(pt.x - core * 0.5, pt.y - core * 0.5, core, core);
        }
      }

      // Scroll-drifting ambient dust (moves vertically/horizontally purely from scroll progress)
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        const x = ((d.u + p * 0.16 * (d.rand1 > 0.5 ? 1 : -1) + 1) % 1) * width;
        const y = ((d.v + 0.5 - p * (0.28 + d.rand1 * 0.25) + 1) % 1) * height;
        const size = 2.0 + d.rand1 * 3.4;
        ctx.globalAlpha = (0.14 + d.rand1 * 0.28) * glowScale;
        ctx.drawImage(sprites[d.colorPick], x - size * 0.5, y - size * 0.5, size, size);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (prefersReduced) {
        stopLoop();
        canvas.dataset.animationState = 'reduced-motion';
        return;
      }

      const delta = targetProgress - currentProgress;
      if (Math.abs(delta) < 0.0004) {
        currentProgress = targetProgress;
        drawFrame(currentProgress);
        stopLoop();
        canvas.dataset.animationState = 'idle';
        return;
      }

      // Smooth exponential damping purely toward the visitor's scroll target
      currentProgress += delta * 0.16;
      drawFrame(currentProgress);
      canvas.dataset.animationState = 'scrolling';
      rafId = requestAnimationFrame(tick);
    };

    const kickLoop = () => {
      if (prefersReduced) {
        stopLoop();
        canvas.dataset.animationState = 'reduced-motion';
        drawFrame(0);
        return;
      }
      if (!rafId) {
        canvas.dataset.animationState = 'scrolling';
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (prefersReduced) return;
      targetProgress = readScrollProgress();
      kickLoop();
    };

    const onResize = () => {
      resize();
      targetProgress = readScrollProgress();
      if (prefersReduced) {
        currentProgress = 0;
        drawFrame(0);
        canvas.dataset.animationState = 'reduced-motion';
      } else {
        currentProgress = targetProgress;
        drawFrame(currentProgress);
        canvas.dataset.animationState = 'idle';
      }
    };

    resize();
    targetProgress = prefersReduced ? 0 : readScrollProgress();
    currentProgress = targetProgress;
    drawFrame(currentProgress);
    canvas.dataset.animationState = prefersReduced ? 'reduced-motion' : 'idle';

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    // Re-sync max scroll height cleanly when expandable sections (e.g. More Experiments) toggle
    const ro = new ResizeObserver(() => {
      if (prefersReduced) return;
      const next = readScrollProgress();
      if (Math.abs(next - targetProgress) > 0.001) {
        targetProgress = next;
        kickLoop();
      }
    });
    ro.observe(document.documentElement);

    return () => {
      stopLoop();
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [prefersReduced]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      aria-hidden="true"
    >
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-70" />
      <canvas
        ref={canvasRef}
        data-testid="scroll-wave-canvas"
        className="block h-full w-full"
      />
      {/* Subtle architectural vignette keeping text contrast crisp across all sections */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 44%, rgba(5, 5, 5, 0.25) 0%, rgba(5, 5, 5, 0.58) 72%, rgba(5, 5, 5, 0.86) 100%)',
        }}
      />
    </div>
  );
};
