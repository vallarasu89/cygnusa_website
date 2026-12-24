import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export const ServicesHero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const h = heroRef.current;
    if (!h) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let p = 0;
    let on = true;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const r = h.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
    };

    const onPointerLeave = () => {
      tx = 0;
      ty = 0;
    };

    h.addEventListener('pointermove', onPointerMove);
    h.addEventListener('pointerleave', onPointerLeave);

    const btns = Array.from(h.querySelectorAll<HTMLAnchorElement>('.cyg-btns a'));
    const btnCleanups = btns.map((a) => {
      const move = (e: PointerEvent) => {
        const r = a.getBoundingClientRect();
        a.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.15}px ${(e.clientY - r.top - r.height / 2) * 0.25}px`;
      };
      const leave = () => {
        a.style.translate = '';
      };
      a.addEventListener('pointermove', move);
      a.addEventListener('pointerleave', leave);
      return () => {
        a.removeEventListener('pointermove', move);
        a.removeEventListener('pointerleave', leave);
      };
    });

    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      const t = Math.min(1, Math.max(0, -h.getBoundingClientRect().top / (h.offsetHeight * 0.45)));
      p += (t - p) * 0.1;
      h.style.setProperty('--mx', x.toFixed(4));
      h.style.setProperty('--my', y.toFixed(4));
      h.style.setProperty('--p', p.toFixed(4));
      if (on) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      const was = on;
      on = entry.isIntersecting;
      h.classList.toggle('off', !on);
      if (on && !was) {
        tick();
      }
    });
    observer.observe(h);
    tick();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      h.removeEventListener('pointermove', onPointerMove);
      h.removeEventListener('pointerleave', onPointerLeave);
      btnCleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <style>{`
        .cyg-hero{--blue:#0a9ee0;--silver:#d8c9a8;--mx:0;--my:0;--p:0;position:relative;min-height:100vh;overflow:hidden;display:grid;grid-template-columns:1.05fr 1fr;align-items:center;gap:24px;padding:110px 5vw 60px;box-sizing:border-box;background:radial-gradient(90% 80% at 75% 45%,#12466b,transparent 65%),#071a2c;color:#fff;font-family:Inter,sans-serif}
        .cyg-hero *{box-sizing:border-box}
        .cyg-floor{position:absolute;left:-50%;right:-50%;bottom:-10%;height:60%;background:linear-gradient(#d8c9a822 1px,transparent 1px) 0 0/100% 56px,linear-gradient(90deg,#d8c9a822 1px,transparent 1px) 0 0/80px 100%;transform:perspective(500px) rotateX(62deg) translateX(calc(var(--mx)*-24px));mask-image:linear-gradient(transparent,#000 60%)}
        .cyg-copy{position:relative;z-index:2;transform:translateY(calc(var(--p)*-50px))}
        .cyg-copy h1{font:600 clamp(2.3rem,4.8vw,4.6rem)/1.1 Poppins,sans-serif;margin:0 0 24px;letter-spacing:-.02em}
        .cyg-hero .line{display:block;overflow:hidden;padding-bottom:.06em}
        .cyg-hero .line span{display:block;animation:cygRise 1s cubic-bezier(.2,.8,.2,1) both}
        .cyg-hero .line+.line span{animation-delay:.15s;font-weight:300;color:var(--silver)}
        .cyg-copy p{max-width:52ch;line-height:1.7;color:#c4d3e0;animation:cygFade 1s .7s both}
        .cyg-btns{display:flex;flex-wrap:wrap;gap:16px;margin-top:32px;animation:cygFade 1s .95s both}
        .cyg-btns a{position:relative;overflow:hidden;padding:17px 34px;border-radius:4px;font-weight:600;color:#fff;text-decoration:none;border:1px solid #d8c9a877;transition:translate .2s,border-color .3s}
        .cyg-btns a:first-child{background:var(--blue);border-color:var(--blue)}
        .cyg-btns a::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#fff6 50%,transparent 65%);translate:-100%;transition:translate .6s}
        .cyg-btns a:hover::after,.cyg-btns a:focus-visible::after{translate:100%}
        .cyg-btns a:hover{border-color:var(--silver)}
        .cyg-btns a:focus-visible{outline:2px solid var(--silver);outline-offset:3px}
        .cyg-scene{position:relative;height:540px;perspective:1400px}
        .cyg-stack{position:absolute;left:50%;top:50%;transform-style:preserve-3d;transform:translateY(40px) rotateX(calc(58deg - var(--my)*8deg)) rotateZ(calc(-42deg + var(--mx)*14deg))}
        .cyg-hero .plate{--s:300px;position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s)/-2);transform-style:preserve-3d;transform:translateZ(calc(var(--i)*(62px + var(--p)*70px)));transition:filter .3s}
        .cyg-hero .face{position:absolute;inset:0;border:1px solid #9fd8f588;border-radius:10px;background:linear-gradient(135deg,#1b5c8acc,#0b2a47dd);box-shadow:-14px 14px 0 #051321aa,inset 0 0 40px #0a9ee044;animation:cygBuild 1.3s cubic-bezier(.2,.8,.2,1) calc(var(--i)*.28s + .3s) both;padding:26px;display:grid;gap:12px}
        .cyg-hero .plate:hover{filter:brightness(1.35)}
        .cyg-hero .rack{grid-template-columns:repeat(4,1fr)}
        .cyg-hero .rack i{border-radius:3px;background:repeating-linear-gradient(#0a9ee055 0 3px,#06182a 3px 14px);position:relative}
        .cyg-hero .rack i::after{content:"";position:absolute;left:7px;top:8px;width:6px;height:6px;border-radius:50%;background:#6ff5c2;box-shadow:0 22px #0a9ee0,0 58px var(--silver);animation:cygBlink 2s infinite alternate}
        .cyg-hero .rack i:nth-child(even)::after{animation-delay:.9s}
        .cyg-hero .shield{place-items:center}
        .cyg-hero .shield i{grid-area:1/1;border-radius:50%;border:1px dashed var(--silver);width:90%;aspect-ratio:1;animation:cygSpin 30s linear infinite}
        .cyg-hero .shield i+i{width:62%;animation-direction:reverse}
        .cyg-hero .shield i+i+i{width:28%;border:8px solid var(--blue)}
        .cyg-hero svg.face{width:100%;height:100%;display:block;padding:0;fill:none;stroke:#bfe8ff;stroke-width:1.5}
        .cyg-hero svg .flow{stroke:var(--silver);stroke-dasharray:6 14;animation:cygFlow 2s linear infinite}
        .cyg-hero .tag{position:absolute;right:2%;z-index:2;font-size:.9rem;color:var(--silver);border-bottom:1px solid #d8c9a866;padding:6px 0;opacity:calc(var(--p)*2.5);translate:calc((1 - var(--p))*30px) 0}
        @keyframes cygRise{from{transform:translateY(110%)}}
        @keyframes cygFade{from{opacity:0;transform:translateY(16px)}}
        @keyframes cygBuild{from{opacity:0;transform:translateZ(520px)}}
        @keyframes cygBlink{to{opacity:.25}}
        @keyframes cygSpin{to{rotate:360deg}}
        @keyframes cygFlow{to{stroke-dashoffset:-40}}
        .cyg-hero.off *,.cyg-hero.off *::after{animation-play-state:paused!important}
        @media(max-width:900px){.cyg-hero{grid-template-columns:1fr}.cyg-scene{height:380px;scale:.75;margin:-20px -40px}.cyg-hero .tag{display:none}}
        @media(prefers-reduced-motion:reduce){.cyg-hero *{animation:none!important}}
      `}</style>
      <section ref={heroRef} className="cyg-hero">
        <div className="cyg-floor" aria-hidden="true" />
        <div className="cyg-copy">
          <h1>
            <span className="line">
              <span>Enterprise Technology</span>
            </span>
            <span className="line">
              <span>Engineered to Scale.</span>
            </span>
          </h1>
          <p>
            We deliver structured technology consulting, modern software engineering, and 24/7 managed infrastructure operations tailored to fast-growth SMBs and established enterprises worldwide.
          </p>
          <div className="cyg-btns">
            <Link to="/contact">Book a Consultation</Link>
            <Link to="/solutions">Explore Solutions</Link>
          </div>
        </div>
        <div className="cyg-scene" aria-hidden="true">
          <div className="cyg-stack">
            <div className="plate" style={{ '--i': -1 } as React.CSSProperties}>
              <div className="face rack">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="plate" style={{ '--i': 0, '--s': '260px' } as React.CSSProperties}>
              <svg className="face" viewBox="0 0 260 260">
                <path className="flow" d="M40 200L90 110L170 150L220 60M90 110L60 50M170 150L200 215" />
                <path d="M95 120a28 28 0 0 1 8-55 36 36 0 0 1 68 8 24 24 0 0 1-3 47z" />
                <circle cx="40" cy="200" r="9" />
                <circle cx="220" cy="60" r="9" />
                <circle cx="200" cy="215" r="9" />
                <circle cx="60" cy="50" r="9" />
              </svg>
            </div>
            <div className="plate" style={{ '--i': 1, '--s': '210px' } as React.CSSProperties}>
              <div className="face shield">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="plate" style={{ '--i': 2, '--s': '150px' } as React.CSSProperties}>
              <svg className="face" viewBox="0 0 150 150">
                <path d="M20 125H130M30 125V90M55 125V70M80 125V82M105 125V48" />
                <path className="flow" d="M25 75L55 48L80 60L125 22" />
              </svg>
            </div>
          </div>
          <span className="tag" style={{ top: '14%' }}>
            Virtual CTO strategy
          </span>
          <span className="tag" style={{ top: '34%' }}>
            Cybersecurity
          </span>
          <span className="tag" style={{ top: '58%' }}>
            Hybrid cloud
          </span>
          <span className="tag" style={{ top: '78%' }}>
            Infrastructure
          </span>
        </div>
      </section>
    </>
  );
};
