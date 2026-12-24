import React, { useEffect, useRef } from 'react';

export const ServicesITAnimation: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const tr = trackRef.current;
    const c = canvasRef.current;
    if (!tr || !c) return;
    const x = c.getContext('2d');
    if (!x) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0;
    let H = 0;
    let P = 0;
    let rafId = 0;
    let ac: AudioContext | null = null;
    let last = -1;

    const sm = (a: number, b: number, v: number) => {
      const q = Math.min(1, Math.max(0, (v - a) / (b - a)));
      return q * q * (3 - 2 * q);
    };

    const line = (pts: number[][], col: string, w = 2) => {
      x.strokeStyle = col;
      x.lineWidth = w;
      x.beginPath();
      pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
      x.stroke();
    };

    const box = (X: number, Y: number, w: number, h: number, r = 8, fill = '#0d2654', edge = '#4fc3ff') => {
      x.beginPath();
      x.roundRect(X - w / 2, Y - h / 2, w, h, r);
      x.fillStyle = fill;
      x.fill();
      x.strokeStyle = edge;
      x.lineWidth = 2;
      x.stroke();
    };

    const dot = (X: number, Y: number, r: number, col: string) => {
      x.shadowColor = col;
      x.shadowBlur = 14;
      x.fillStyle = col;
      x.beginPath();
      x.arc(X, Y, r, 0, Math.PI * 2);
      x.fill();
      x.shadowBlur = 0;
    };

    const along = (pts: number[][], u: number): [number, number] => {
      const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
      let d = u * L.reduce((a, b) => a + b, 0);
      let i = 0;
      while (d > L[i] && i < L.length - 1) d -= L[i++];
      const k = L[i] ? d / L[i] : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    };

    const cable = (pts: number[][], t: number, n: number, col = '#8fe8ff') => {
      line(pts, 'rgba(79,195,255,.3)');
      for (let i = 0; i < 2; i++) {
        const [px, py] = along(pts, (t * 0.35 + n * 0.17 + i * 0.5) % 1);
        dot(px, py, 3.5, col);
      }
    };

    const server = (X: number, Y: number, t: number, n: number) => {
      box(X, Y, 90, 112);
      for (let i = 0; i < 5; i++) {
        const y = Y - 40 + i * 20;
        box(X, y, 70, 13, 3, '#081a3d', '#24558f');
        for (let j = 0; j < 3; j++) {
          dot(X + 12 + j * 8, y, 2, Math.sin(t * 4 + n * 3 + i * 2 + j) > 0 ? '#5dffb0' : '#1c4a70');
        }
      }
    };

    const laptop = (X: number, Y: number, t: number, n: number) => {
      box(X, Y - 10, 88, 56, 6);
      for (let i = 0; i < 4; i++) {
        line(
          [
            [X - 30, Y - 26 + i * 11],
            [X - 30 + 20 + 35 * Math.abs(Math.sin(t + n + i)), Y - 26 + i * 11],
          ],
          i % 2 ? '#8fe8ff' : '#3d8fd6',
          3
        );
      }
      box(X, Y + 26, 112, 9, 4, '#4fc3ff');
    };

    const S: Array<(t: number) => void> = [
      // 1. Cloud infrastructure
      (t) => {
        [-330, -165, 0, 165, 330].forEach((X, i) => {
          cable(
            [
              [X * 0.25, -70],
              [X * 0.25, 20],
              [X, 20],
              [X, 94],
            ],
            t,
            i
          );
          server(X, 150, t, i);
        });
        x.fillStyle = '#10346e';
        x.strokeStyle = '#8fe8ff';
        x.lineWidth = 3;
        x.shadowColor = '#2f9dff';
        x.shadowBlur = 40;
        x.beginPath();
        x.moveTo(-105, -60);
        x.bezierCurveTo(-175, -60, -165, -155, -90, -145);
        x.bezierCurveTo(-75, -230, 55, -240, 80, -160);
        x.bezierCurveTo(165, -175, 185, -60, 105, -60);
        x.closePath();
        x.fill();
        x.stroke();
        x.shadowBlur = 0;
        for (const k of [-1, 1]) {
          const X = k * 30;
          const o = ((t * 30 * k) % 24 + 24) % 24;
          line(
            [
              [X, -90 - o * 0.3],
              [X, -160],
            ],
            '#8fe8ff',
            5
          );
          line(
            [
              [X - 12, k < 0 ? -102 : -146],
              [X, k < 0 ? -88 : -162],
              [X + 12, k < 0 ? -102 : -146],
            ],
            '#8fe8ff',
            5
          );
        }
      },
      // 2. Cyber security
      (t) => {
        for (let r = 0; r < 3; r++) {
          x.setLineDash([40 + r * 30, 22]);
          x.lineDashOffset = t * (r % 2 ? 30 : -30);
          x.strokeStyle = `rgba(79,195,255,${0.6 - r * 0.15})`;
          x.lineWidth = 3;
          x.beginPath();
          x.arc(0, 0, 150 + r * 40, 0, Math.PI * 2);
          x.stroke();
        }
        x.setLineDash([]);
        for (let i = 0; i < 14; i++) {
          const u = (t * 0.3 + i * 0.37) % 1;
          const a = i * 2.4;
          const r = 400 - u * 170;
          if (u < 0.9) {
            dot(Math.cos(a) * r, Math.sin(a) * r * 0.7, 5, '#ff6473');
          } else {
            dot(Math.cos(a) * 232, Math.sin(a) * 165, 5 + (u - 0.9) * 130, `rgba(143,232,255,${(1 - u) * 8})`);
          }
        }
        x.shadowColor = '#2f9dff';
        x.shadowBlur = 45;
        x.fillStyle = '#10408a';
        x.beginPath();
        x.moveTo(0, -135);
        x.lineTo(110, -95);
        x.quadraticCurveTo(108, 75, 0, 135);
        x.quadraticCurveTo(-108, 75, -110, -95);
        x.closePath();
        x.fill();
        x.strokeStyle = '#8fe8ff';
        x.lineWidth = 4;
        x.stroke();
        x.shadowBlur = 0;
        x.lineWidth = 13;
        x.beginPath();
        x.arc(0, -18, 28, Math.PI, 0);
        x.stroke();
        box(0, 22, 92, 72, 12, '#eaf8ff');
        dot(0, 14, 10, '#10408a');
        line(
          [
            [0, 16],
            [0, 42],
          ],
          '#10408a',
          8
        );
        line(
          [
            [-95, -80 + ((t * 70) % 170)],
            [95, -80 + ((t * 70) % 170)],
          ],
          'rgba(143,232,255,.6)',
          2
        );
      },
      // 3. Connected business network
      (t) => {
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4 + 0.39;
          const X = Math.cos(a) * 340;
          const Y = Math.sin(a) * 185;
          cable(
            [
              [0, 0],
              [X * 0.5, 0],
              [X * 0.5, Y],
              [X, Y],
            ],
            t,
            i
          );
          if (i % 2) server(X, Y, t, i);
          else laptop(X, Y, t, i);
        }
        box(0, 0, 130, 130, 24, '#10408a', '#8fe8ff');
        x.strokeStyle = '#eaf8ff';
        x.lineWidth = 2.5;
        x.beginPath();
        x.arc(0, 0, 42, 0, Math.PI * 2);
        x.stroke();
        for (let i = 0; i < 3; i++) {
          x.beginPath();
          x.ellipse(0, 0, Math.abs(Math.cos(t * 0.7 + i * 1.05)) * 42, 42, 0, 0, Math.PI * 2);
          x.stroke();
        }
        line(
          [
            [-42, 0],
            [42, 0],
          ],
          '#eaf8ff'
        );
      },
      // 4. AI processor
      (t) => {
        for (let s = 0; s < 4; s++) {
          x.save();
          x.rotate((s * Math.PI) / 2);
          for (let i = -3; i <= 3; i++) {
            const y = i * 28;
            const end = 240 + (3 - Math.abs(i)) * 45;
            cable(
              [
                [95, y],
                [150 + Math.abs(i) * 18, y],
                [190 + Math.abs(i) * 18, y + i * 22],
                [end + 90, y + i * 22],
              ],
              t,
              i + s * 2
            );
            dot(end + 90, y + i * 22, 5, '#4fc3ff');
          }
          x.restore();
        }
        for (let i = -3; i <= 3; i++) {
          box(i * 28, -108, 10, 26, 2, '#4fc3ff');
          box(i * 28, 108, 10, 26, 2, '#4fc3ff');
          box(-108, i * 28, 26, 10, 2, '#4fc3ff');
          box(108, i * 28, 26, 10, 2, '#4fc3ff');
        }
        x.shadowColor = '#2f9dff';
        x.shadowBlur = 50;
        box(0, 0, 196, 196, 18, '#0d2a62', '#8fe8ff');
        x.shadowBlur = 0;
        box(0, 0, 136, 136, 10, '#123b80');
        x.fillStyle = '#fff';
        x.font = '700 62px system-ui,sans-serif';
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText('AI', 0, 3);
      },
    ];

    const R = (n: number) => {
      const v = Math.sin(n * 127.1) * 43758.5453;
      return v - Math.floor(v);
    };

    const bolt = (ax: number, ay: number, bx: number, by: number, seed: number, w: number, a: number, depth: number) => {
      let pts: number[][] = [
        [ax, ay],
        [bx, by],
      ];
      let off = Math.hypot(bx - ax, by - ay) * 0.18;
      for (let g = 0; g < 6; g++) {
        const n: number[][] = [pts[0]];
        for (let i = 1; i < pts.length; i++) {
          const [p, q] = [pts[i - 1], pts[i]];
          n.push(
            [
              (p[0] + q[0]) / 2 + (R(seed + g * 97 + i) - 0.5) * off,
              (p[1] + q[1]) / 2 + (R(seed + g * 53 + i + 5) - 0.5) * off * 0.35,
            ],
            q
          );
        }
        pts = n;
        off *= 0.55;
      }
      x.shadowColor = '#4fb8ff';
      x.shadowBlur = 35;
      line(pts, `rgba(90,185,255,${a * 0.55})`, w * 3.5);
      x.shadowBlur = 12;
      line(pts, `rgba(240,250,255,${a})`, w);
      x.shadowBlur = 0;
      if (depth > 0) {
        for (let i = 1; i < 4; i++) {
          const s0 = pts[i * 16];
          const s1 = seed + i * 311;
          bolt(s0[0], s0[1], s0[0] + (R(s1) - 0.5) * W * 0.35, s0[1] + H * (0.08 + R(s1 + 1) * 0.2), s1, w * 0.45, a * 0.65, depth - 1);
        }
      }
    };

    const onPointerDown = () => {};
    // Thunder audio disabled per user request

    const thunder = () => {
      if (!ac || ac.state !== 'running') return;
      const n = Math.floor(ac.sampleRate * 2.2);
      const b = ac.createBuffer(1, n, ac.sampleRate);
      const d = b.getChannelData(0);
      let v = 0;
      for (let i = 0; i < n; i++) {
        const u = i / n;
        v = (v + (Math.random() * 2 - 1) * 0.06) / 1.02;
        d[i] = (v * 2.5 * (1 + 0.6 * Math.sin(u * 38)) + (Math.random() * 2 - 1) * Math.exp(-u * 40) * 0.5) * Math.exp(-u * 3.5);
      }
      const src = ac.createBufferSource();
      const f = ac.createBiquadFilter();
      src.buffer = b;
      f.type = 'lowpass';
      f.frequency.value = 900;
      src.connect(f).connect(ac.destination);
      src.start();
    };

    const storm = (t: number, pos: number, k: number) => {
      const n = Math.floor(t / 1.7);
      const age = t - n * 1.7;
      for (let i = 0; i < 9; i++) {
        const X = (i / 8) * W + Math.sin(t * 0.2 + i) * 60;
        const r = W * 0.16;
        const g = x.createRadialGradient(X, 0, 0, X, 0, r);
        g.addColorStop(0, 'rgba(75,100,140,.45)');
        g.addColorStop(1, 'transparent');
        x.fillStyle = g;
        x.fillRect(X - r, 0, r * 2, r);
      }
      if (age > 0.6) {
        c.style.translate = '';
        return;
      }
      if (n !== last) {
        last = n;
        thunder();
      }
      const a = (1 - age / 0.6) * (Math.sin(age * 55) > -0.4 ? 1 : 0.25);
      const ty = H / 2 + [-200, -135, -65, -98][Math.round(pos)] * k;
      x.fillStyle = `rgba(150,200,255,${a * 0.22})`;
      x.fillRect(0, 0, W, H);
      bolt(W * (0.2 + R(n) * 0.6), -10, W / 2, ty, n * 13 + 1, 3.5, a, 1);
      if (n % 2) {
        bolt(W * (R(n + 7) < 0.5 ? 0.08 : 0.92), -10, W * (R(n + 7) < 0.5 ? 0.2 : 0.8), H * 0.85, n * 29 + 3, 2, a * 0.8, 1);
      }
      const g = x.createRadialGradient(W / 2, ty, 0, W / 2, ty, 130 * k);
      g.addColorStop(0, `rgba(220,242,255,${a})`);
      g.addColorStop(1, 'transparent');
      x.fillStyle = g;
      x.fillRect(W / 2 - 130 * k, ty - 130 * k, 260 * k, 260 * k);
      c.style.translate = `${Math.sin(t * 90) * 7 * a}px ${Math.cos(t * 77) * 5 * a}px`;
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const goal = still ? 0 : Math.min(1, Math.max(0, -tr.getBoundingClientRect().top / Math.max(1, tr.offsetHeight - H)));
      P += (goal - P) * 0.08;

      x.globalAlpha = 1;
      const g = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.7);
      g.addColorStop(0, '#0c2556');
      g.addColorStop(1, '#040b1f');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);

      for (let X = (W / 2) % 48; X < W; X += 48) {
        for (let Y = (H / 2) % 48; Y < H; Y += 48) {
          x.fillStyle = 'rgba(120,180,255,.14)';
          x.fillRect(X, Y, 2, 2);
        }
      }

      const pos = P * 3;
      const k = Math.min(W / 900, H / 560);
      const intro = still ? 1 : sm(0, 1.4, t);
      S.forEach((scene, i) => {
        const d = pos - i;
        const a = (1 - sm(0.25, 0.75, Math.abs(d))) * intro;
        if (a < 0.01) return;
        x.save();
        x.globalAlpha = a;
        x.translate(W / 2, H / 2);
        const z = k * (1 + d * 0.35) * (0.9 + 0.1 * intro);
        x.scale(z, z);
        scene(t);
        x.restore();
      });

      x.globalAlpha = 1;
      if (!still) rafId = requestAnimationFrame(draw);
    };

    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = c.clientWidth;
      H = c.clientHeight;
      c.width = W * d;
      c.height = H * d;
      x.setTransform(d, 0, 0, d, 0, 0);
      if (still) draw(3000);
    };

    window.addEventListener('resize', size);
    size();
    if (!still) rafId = requestAnimationFrame(draw);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointerdown', onPointerDown);
      if (ac) {
        ac.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div ref={trackRef} className="relative bg-[#061330] h-[500vh] motion-reduce:h-auto">
      <canvas
        ref={canvasRef}
        className="sticky top-0 block w-full h-screen h-[100svh]"
        aria-label="Animation of cloud servers, cyber security, business network and AI processing"
      />
    </div>
  );
};
