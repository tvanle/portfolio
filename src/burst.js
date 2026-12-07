// Game-style tap feedback: particles + shockwave ring on a 2D overlay canvas.
// The loop only runs while something is alive.
export function createBurst(canvas, { reducedMotion = false } = {}) {
  const ctx = canvas.getContext('2d');
  const colors = ['#c6ff3d', '#3de0ff', '#7c5cff', '#ff5c8a', '#ffb547'];
  let parts = [];
  let rings = [];
  let running = false;
  let dpr = 1;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
  };
  resize();
  window.addEventListener('resize', resize);

  function loop() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    rings = rings.filter((r) => (r.life -= 0.035) > 0);
    for (const r of rings) {
      r.radius += (r.max - r.radius) * 0.12;
      ctx.strokeStyle = `rgba(198,255,61,${r.life})`;
      ctx.lineWidth = 2 * r.life;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    parts = parts.filter((p) => (p.life -= p.decay) > 0);
    for (const p of parts) {
      p.vy += 0.18;
      p.vx *= 0.98;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape) ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    if (parts.length || rings.length) requestAnimationFrame(loop);
    else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  return {
    explode(x, y, count = 22) {
      if (reducedMotion) return;
      rings.push({ x, y, radius: 4, max: 60 + count, life: 1 });
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 2 + Math.random() * (count > 30 ? 9 : 6);
        parts.push({
          x, y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s - 2,
          size: 4 + Math.random() * 6,
          rot: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.4,
          life: 1,
          decay: 0.012 + Math.random() * 0.02,
          color: colors[(Math.random() * colors.length) | 0],
          shape: Math.random() < 0.5,
        });
      }
      if (!running) { running = true; requestAnimationFrame(loop); }
    },
  };
}
