import { useRef, useEffect } from 'react';

const MOCK_VIDEO_URL = 'https://assets.mixkit.co/videos/47258/47258-720.mp4';

export function VideoPlayer({ streamState, isRecording, onFpsUpdate }) {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const animRef = useRef(null);
  const fpsRef = useRef({ frames: 0, lastTime: performance.now(), value: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('[VideoPlayer] failed to get 2d context');
      return;
    }
    let phase = 0;
    let hidden = false;

    const onVisibility = () => {
      hidden = document.hidden;
      if (!hidden) {
        animRef.current = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (time) => {
      if (hidden) return;
      const w = canvas.width;
      const h = canvas.height;

      if (w === 0 || h === 0) {
        animRef.current = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(6, 182, 212, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      phase = (phase + 0.015) % (Math.PI * 2);
      const scanY = h * 0.5 + Math.sin(phase) * h * 0.35;
      const grad = ctx.createLinearGradient(0, scanY - 25, 0, scanY + 25);
      grad.addColorStop(0, 'rgba(6, 182, 212, 0)');
      grad.addColorStop(0.4, 'rgba(6, 182, 212, 0.08)');
      grad.addColorStop(0.5, 'rgba(6, 182, 212, 0.15)');
      grad.addColorStop(0.6, 'rgba(6, 182, 212, 0.08)');
      grad.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 25, w, 50);

      for (let i = 0; i < 40; i++) {
        const px = Math.random() * w;
        const py = Math.random() * h;
        ctx.fillStyle = `rgba(6, 182, 212, ${0.05 + Math.random() * 0.25})`;
        ctx.fillRect(px, py, 1.5, 1.5);
      }

      ctx.strokeStyle = 'rgba(6, 182, 212, 0.1)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 0);
      ctx.lineTo(w * 0.5, h);
      ctx.moveTo(0, h * 0.5);
      ctx.lineTo(w, h * 0.5);
      ctx.stroke();
      ctx.setLineDash([]);

      const bracket = 24;
      const offset = 10;
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.18)';
      ctx.lineWidth = 1;
      [
        { x: offset, y: offset, dx: 1, dy: 1 },
        { x: w - offset, y: offset, dx: -1, dy: 1 },
        { x: offset, y: h - offset, dx: 1, dy: -1 },
        { x: w - offset, y: h - offset, dx: -1, dy: -1 },
      ].forEach(({ x, y, dx, dy }) => {
        ctx.beginPath();
        ctx.moveTo(x, y + bracket * dy);
        ctx.lineTo(x, y);
        ctx.lineTo(x + bracket * dx, y);
        ctx.stroke();
      });

      ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
      ctx.font = '11px "JetBrains Mono", monospace';
      const now = new Date();
      const ts =
        now.toLocaleTimeString('en-US', { hour12: false }) +
        '.' +
        String(now.getMilliseconds()).padStart(3, '0');
      ctx.fillText(ts, 10, h - 10);

      fpsRef.current.frames++;
      const elapsed = time - fpsRef.current.lastTime;
      if (elapsed >= 1000) {
        fpsRef.current.value = Math.round(fpsRef.current.frames / (elapsed / 1000));
        fpsRef.current.frames = 0;
        fpsRef.current.lastTime = time;
        onFpsUpdate?.(fpsRef.current.value);
      }

      if (isRecording) {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
        ctx.lineWidth = 2;
        ctx.strokeRect(2, 2, w - 4, h - 4);
        const pulse = 0.6 + 0.4 * Math.sin(time * 0.003);
        ctx.fillStyle = `rgba(239, 68, 68, ${pulse})`;
        ctx.beginPath();
        ctx.arc(w - 20, 20, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [streamState, isRecording, onFpsUpdate]);


  return (
    <div className="relative w-full h-full bg-gray-950 overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        aria-label="Camera video feed"
      >
        <source src={MOCK_VIDEO_URL} type="video/mp4" />
      </video>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {(streamState === 'connecting' || streamState === 'disconnected') && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-950/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-2">
            <div className="w-6 h-6 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm text-gray-400 font-mono">
              {streamState === 'connecting' ? 'Connecting...' : 'No Signal'}
            </span>
          </div>
        </div>
      )}
      {streamState === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-950/80 backdrop-blur-sm">
          <span className="text-sm text-red-400 font-mono">Signal Lost</span>
        </div>
      )}
    </div>
  );
}
