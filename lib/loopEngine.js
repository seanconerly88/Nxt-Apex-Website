// Canvas animation for the attract / convert / retain loop.
// Plain DOM code driven from React effects; every start function returns a cleanup.

const D = Math.PI / 180;
const BASE = 210 * D;
const STEP = 60 * D;
const NODE_ANGLES = [210, 330, 450];

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function startLoop(o) {
  const cv = o.canvas;
  const ctx = cv.getContext('2d');
  const reduce = prefersReducedMotion();
  const FONT = getComputedStyle(cv).fontFamily || 'system-ui, sans-serif';
  let W = 0, H = 0, cx = 0, cy = 0, rx = 0, ry = 0, narrow = false;
  let mode = 'sys', dots = [], falls = [], flashes = [], spawnT = 0, hover = -1, sel = o.start ?? 1;
  const nodePos = [];
  const st = { in: 0, out: 0, back: 0 };

  const glow = document.createElement('canvas');
  glow.width = glow.height = 64;
  {
    const g = glow.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,240,180,1)');
    gr.addColorStop(0.25, 'rgba(232,200,74,.9)');
    gr.addColorStop(0.6, 'rgba(198,166,44,.25)');
    gr.addColorStop(1, 'rgba(198,166,44,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
  }

  const pt = a => ({ x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), d: (Math.sin(a) + 1) / 2 });
  const mk = a => ({ a, next: BASE + STEP * (Math.floor((a - BASE) / STEP) + 1), laps: 0, fade: 1, retire: false });
  const stats = () => o.onStats({ ...st });
  const flash = (a, text, col) => { const p = pt(a); flashes.push({ x: p.x, y: p.y, text, col, t: 0 }); };

  function size() {
    const r = cv.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    narrow = W < 520;
    rx = narrow ? W / 2 - 34 : Math.min(330, W / 2 - 110);
    ry = rx * 0.4; cx = W / 2; cy = H * 0.5;
    draw();
  }

  function seed() {
    dots = []; falls = []; flashes = [];
    st.in = st.out = st.back = 0;
    for (let k = 0; k < 14; k++) dots.push(mk(BASE + k * (360 / 14) * D));
    stats();
  }

  function update(dt) {
    spawnT += dt;
    if (spawnT > 1.6) { spawnT = 0; if (dots.length < 46) { dots.push(mk(BASE)); st.in++; } }
    for (const d of dots) {
      if (d.retire) { d.fade -= dt * 1.4; continue; }
      d.a += 0.62 * dt;
      while (d.a >= d.next) {
        const k = Math.round((d.next - BASE) / STEP);
        if (k % 2 === 1) {
          if (mode === 'leak' && Math.random() < 0.36) {
            const p = pt(d.next);
            falls.push({ x: p.x, y: p.y, vx: Math.cos(d.next) * 30, vy: -40, t: 0 });
            flash(d.next, o.leaks[((k - 1) / 2) % 3], '#D9604A');
            st.out++; d.retire = true; d.fade = 0;
            break;
          }
        } else if (k % 6 === 0) {
          d.laps++; st.back++;
          if (mode === 'sys' && dots.length < 46 && Math.random() < 0.55) {
            dots.push(mk(BASE - 0.0001)); st.in++;
            flash(BASE, o.refer || '+ referral', '#E8C84A');
          }
          if (d.laps >= 2) d.retire = true;
        }
        d.next += STEP;
      }
    }
    dots = dots.filter(d => d.fade > 0);
    for (const f of falls) { f.t += dt; f.vy += 520 * dt; f.x += f.vx * dt; f.y += f.vy * dt; }
    falls = falls.filter(f => f.t < 1.1);
    for (const f of flashes) f.t += dt;
    flashes = flashes.filter(f => f.t < 1.5);
    stats();
  }

  function ring(from, to, w, a0, a1) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, from, to);
    const g = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0);
    g.addColorStop(0, `rgba(198,166,44,${a0})`);
    g.addColorStop(0.5, `rgba(232,200,74,${a1})`);
    g.addColorStop(1, `rgba(198,166,44,${a0})`);
    ctx.strokeStyle = g; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke();
  }

  function dot(d) {
    const p = pt(d.a), s = 14 + 16 * p.d;
    ctx.globalAlpha = (0.45 + 0.55 * p.d) * Math.max(0, d.fade);
    ctx.drawImage(glow, p.x - s / 2, p.y - s / 2, s, s);
    ctx.globalAlpha = 1;
  }

  function node(i) {
    const a = NODE_ANGLES[i] * D, p = pt(a), on = i === sel || i === hover;
    const r = 8 + 6 * p.d + (on ? 3 : 0);
    nodePos[i] = p;
    ctx.beginPath(); ctx.arc(p.x, p.y, r + (on ? 12 : 7), 0, 7);
    ctx.fillStyle = on ? 'rgba(232,200,74,.28)' : 'rgba(198,166,44,.12)'; ctx.fill();
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7);
    ctx.fillStyle = i === sel ? '#E8C84A' : '#0A1022'; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#E8C84A'; ctx.stroke();
    ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.38, 0, 7);
    ctx.fillStyle = i === sel ? '#0A1022' : '#E8C84A'; ctx.fill();
    ctx.font = `700 ${narrow ? 14 : 16}px ${FONT}`;
    ctx.fillStyle = on ? '#E8C84A' : '#F3F1EA';
    ctx.textBaseline = 'middle';
    let lx, ly;
    if (narrow) {
      ctx.textAlign = 'center'; lx = p.x;
      ly = Math.sin(a) > 0 ? p.y + r + 20 : p.y - r - 18;
    } else {
      const c = Math.cos(a);
      ctx.textAlign = c > 0.2 ? 'left' : c < -0.2 ? 'right' : 'center';
      lx = p.x + c * (r + 16);
      ly = Math.sin(a) > 0 ? p.y + r + 22 : p.y - r - 14;
    }
    ctx.fillText(o.nodes[i], lx, ly);
  }

  function draw() {
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx * 1.2);
    bg.addColorStop(0, 'rgba(198,166,44,.10)');
    bg.addColorStop(1, 'rgba(198,166,44,0)');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const front = d => Math.sin(d.a) >= 0;
    ring(Math.PI, Math.PI * 2, 4, 0.18, 0.35);
    dots.filter(d => !front(d)).forEach(dot);
    node(0); node(1);
    ring(0, Math.PI, 10, 0.45, 0.95);
    dots.filter(front).forEach(dot);
    node(2);
    for (const f of falls) {
      ctx.globalAlpha = Math.max(0, 1 - f.t / 1.1);
      ctx.beginPath(); ctx.arc(f.x, f.y, 4.5, 0, 7); ctx.fillStyle = '#D9604A'; ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const f of flashes) {
      ctx.globalAlpha = Math.max(0, 1 - f.t / 1.5);
      ctx.font = `600 13px ${FONT}`; ctx.fillStyle = f.col;
      ctx.fillText(f.text, Math.min(W - 70, Math.max(70, f.x)), f.y - 34 - f.t * 18);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(243,241,234,.62)'; ctx.font = `500 13px ${FONT}`;
    ctx.fillText(o.center || 'people in the loop', cx, cy + (narrow ? 12 : 16));
    ctx.fillStyle = mode === 'leak' ? '#D9604A' : '#E8C84A';
    ctx.font = `800 ${narrow ? 26 : 34}px ${FONT}`;
    ctx.fillText(String(dots.filter(d => !d.retire).length), cx, cy - (narrow ? 10 : 12));
  }

  function pick(e) {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = -1, bd = 34;
    nodePos.forEach((p, i) => { const dd = Math.hypot(p.x - x, p.y - y); if (dd < bd) { bd = dd; best = i; } });
    return best;
  }

  const onMove = e => {
    const h = pick(e);
    if (h !== hover) { hover = h; cv.style.cursor = h >= 0 ? 'pointer' : 'default'; if (reduce) draw(); }
  };
  const onLeave = () => { hover = -1; if (reduce) draw(); };
  const onClick = e => { const h = pick(e); if (h >= 0) { sel = h; o.onSelect(h); draw(); } };
  cv.addEventListener('pointermove', onMove);
  cv.addEventListener('pointerleave', onLeave);
  cv.addEventListener('click', onClick);

  const ro = new ResizeObserver(size);
  ro.observe(cv);
  seed(); size();

  let raf = 0, io = null;
  if (!reduce) {
    let last = performance.now(), visible = true;
    io = new IntersectionObserver(es => { visible = es[0].isIntersecting; });
    io.observe(cv);
    const tick = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (visible) { update(dt); draw(); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  return {
    setMode(m) { mode = m; seed(); draw(); },
    select(i) { sel = i; draw(); },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (io) io.disconnect();
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerleave', onLeave);
      cv.removeEventListener('click', onClick);
    },
  };
}
