import { useEffect, useRef } from 'react';

interface MatrixRainProps {
  active: boolean;
  onDone: () => void;
}

const GLYPHS = '01ABCDEF{}[]()<>;:=+-*/|&_$#@!?go_rust_py_c_0x7a';
const DURATION_MS = 2800;

export function MatrixRain({ active, onDone }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const bgDark = styles.getPropertyValue('--tn-bg-dark').trim() || '#16161e';
    const palette = [
      styles.getPropertyValue('--tn-blue').trim() || '#7aa2f7',
      styles.getPropertyValue('--tn-cyan').trim() || '#7dcfff',
      styles.getPropertyValue('--tn-teal').trim() || '#73daca',
      styles.getPropertyValue('--tn-magenta').trim() || '#bb9af7',
      styles.getPropertyValue('--tn-green').trim() || '#9ece6a',
    ];
    const headColor = styles.getPropertyValue('--tn-fg').trim() || '#c0caf5';

    const fontSize = 14;
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let columns = Math.ceil(width / fontSize);
    let drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -24));

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      columns = Math.ceil(width / fontSize);
      drops = Array.from({ length: columns }, (_, i) => drops[i] ?? Math.floor(Math.random() * -20));
    };

    const handleDismiss = (e: KeyboardEvent) => {
      e.preventDefault();
      onDoneRef.current();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleDismiss, { once: true });

    let rafId = 0;
    let lastTick = 0;
    const startTime = performance.now();

    const draw = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed >= DURATION_MS) {
        onDoneRef.current();
        return;
      }

      if (now - lastTick >= 40) {
        lastTick = now;
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = bgDark;
        ctx.fillRect(0, 0, width, height);

        ctx.globalAlpha = elapsed > DURATION_MS - 600 ? Math.max(0, (DURATION_MS - elapsed) / 600) : 0.92;
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < columns; i++) {
          const y = drops[i] * fontSize;
          if (y >= 0 && y < height + fontSize) {
            const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            ctx.fillStyle = Math.random() > 0.84 ? headColor : palette[i % palette.length];
            ctx.fillText(char, i * fontSize, y);
          }
          if (y > height && Math.random() > 0.96) {
            drops[i] = Math.floor(Math.random() * -12);
          } else {
            drops[i] += 1;
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleDismiss);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      onClick={onDone}
      className="fixed inset-0 z-50 cursor-pointer"
    />
  );
}
