import { useEffect, useRef, useState } from 'react';

const WAVES = ['sine', 'square', 'triangle'];

// Two-channel oscilloscope. Pointer position over the hero sets frequency and amplitude,
// and hovering over the canvas places a measurement probe on channel 1.
export default function Scope({ heroRef, theme }) {
  const canvasRef = useRef(null);
  const readoutRef = useRef(null);
  const api = useRef({ draw: () => {}, readColors: () => {}, wave: 'sine' });
  const [waveIdx, setWaveIdx] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    const readout = readoutRef.current;
    if (!canvas || !hero || !readout) return undefined;

    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    const s = {
      w: 0, h: 0, phase: 0, freq: 2, amp: 0.55, tFreq: 2, tAmp: 0.55,
      probeX: null, reveal: reduce ? 1 : 0, last: 0, running: false, raf: 0,
    };
    const colors = { trace: '#0E6B4E', grid: '#C9D8CF', axis: '#B4C8BD', accent: '#8A5710', ink: '#10261F', bg: '#F5F9F6' };

    function readColors() {
      const cs = getComputedStyle(root);
      const v = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
      colors.trace = v('--trace', colors.trace);
      colors.grid = v('--grid', colors.grid);
      colors.axis = v('--line', colors.axis);
      colors.accent = v('--accent', colors.accent);
      colors.ink = v('--ink', colors.ink);
      colors.bg = v('--surface', colors.bg);
    }

    function shape(t) {
      const p = (((t / (2 * Math.PI)) % 1) + 1) % 1;
      if (api.current.wave === 'sine') return Math.sin(t);
      if (api.current.wave === 'square') return p < 0.5 ? 1 : -1;
      return 1 - 4 * Math.abs(p - 0.5);
    }

    function draw() {
      const { w, h } = s;
      if (!w) return;
      ctx.clearRect(0, 0, w, h);

      const cols = 12;
      const rows = 6;
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.grid;
      ctx.beginPath();
      for (let i = 1; i < cols; i += 1) {
        const gx = Math.round((w * i) / cols) + 0.5;
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
      }
      for (let i = 1; i < rows; i += 1) {
        const gy = Math.round((h * i) / rows) + 0.5;
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
      }
      ctx.stroke();
      ctx.strokeStyle = colors.axis;
      ctx.beginPath();
      ctx.moveTo(0, h / 2 + 0.5);
      ctx.lineTo(w, h / 2 + 0.5);
      ctx.stroke();

      const mid = h / 2;
      const A = ((h / 2 - 14) * s.amp) / 0.9;
      const end = w * s.reveal;
      const cycles = s.freq * 1.6;

      // Channel 2: shifted a quarter cycle, in copper.
      ctx.globalAlpha = 0.6;
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let x = 0; x <= end; x += 2) {
        const t = (x / w) * cycles * 2 * Math.PI - s.phase + Math.PI / 2;
        const y = mid - A * 0.6 * shape(t);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Channel 1.
      ctx.strokeStyle = colors.trace;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x <= end; x += 2) {
        const t = (x / w) * cycles * 2 * Math.PI - s.phase;
        const y = mid - A * shape(t);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      let text = `CH1 ${(s.freq * 0.5).toFixed(1)} kHz\nAmp ${(s.amp * 5).toFixed(1)} V peak`;
      if (s.probeX !== null && s.probeX <= end) {
        const t = (s.probeX / w) * cycles * 2 * Math.PI - s.phase;
        const val = shape(t);
        const y = mid - A * val;
        ctx.strokeStyle = colors.ink;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(s.probeX + 0.5, 0);
        ctx.lineTo(s.probeX + 0.5, h);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
        ctx.fillStyle = colors.trace;
        ctx.strokeStyle = colors.bg;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(s.probeX, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        text += `\nProbe ${(val * s.amp * 5).toFixed(2)} V`;
      }
      readout.textContent = text;
    }

    function frame(now) {
      if (!s.running) return;
      const dt = Math.min((now - s.last) / 1000, 0.05);
      s.last = now;
      s.freq += (s.tFreq - s.freq) * Math.min(dt * 5, 1);
      s.amp += (s.tAmp - s.amp) * Math.min(dt * 5, 1);
      s.phase += dt * 2.4 * s.freq;
      if (s.reveal < 1) s.reveal = Math.min(1, s.reveal + dt / 1.3);
      draw();
      s.raf = requestAnimationFrame(frame);
    }
    function start() {
      if (reduce || s.running) return;
      s.running = true;
      s.last = performance.now();
      s.raf = requestAnimationFrame(frame);
    }
    function stop() {
      s.running = false;
      cancelAnimationFrame(s.raf);
    }
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      s.w = r.width;
      s.h = r.height;
      canvas.width = Math.round(s.w * dpr);
      canvas.height = Math.round(s.h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      const px = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
      const py = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
      s.tFreq = 1 + px * 4.5;
      s.tAmp = 0.85 - py * 0.6;
      const c = canvas.getBoundingClientRect();
      const inside = e.clientX >= c.left && e.clientX <= c.right && e.clientY >= c.top && e.clientY <= c.bottom;
      s.probeX = inside ? e.clientX - c.left : null;
      if (reduce) {
        s.freq = s.tFreq;
        s.amp = s.tAmp;
        draw();
      }
    };
    const onLeave = () => {
      s.probeX = null;
      if (reduce) draw();
    };

    api.current.draw = draw;
    api.current.readColors = readColors;

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', resize);

    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
      : null;
    if (io) io.observe(hero);
    else start();

    readColors();
    resize();
    start();

    return () => {
      stop();
      if (io) io.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, [heroRef]);

  useEffect(() => {
    api.current.wave = WAVES[waveIdx];
    api.current.draw();
  }, [waveIdx]);

  useEffect(() => {
    api.current.readColors();
    api.current.draw();
  }, [theme]);

  return (
    <div className="scope">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="readout" ref={readoutRef} aria-hidden="true" />
      <button className="wave-btn" type="button" onClick={() => setWaveIdx((i) => (i + 1) % WAVES.length)}>
        Waveform: {WAVES[waveIdx]}
      </button>
    </div>
  );
}
