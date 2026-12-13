'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Lenis from 'lenis';

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);
export { Arrow };

/* Drawing-sheet frame with zone markers 1-8 / A-F. */
export function Frame() {
  return (
    <div className="frame" aria-hidden="true">
      <div className="zones-x">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <span key={n}>{n}</span>)}</div>
      <div className="zones-y">{['A', 'B', 'C', 'D', 'E', 'F'].map((n) => <span key={n}>{n}</span>)}</div>
    </div>
  );
}

export function Nav({ home = true }) {
  const [open, setOpen] = useState(false);
  const h = (id) => (home ? `#${id}` : `/#${id}`);
  const links = [
    ['Projects', h('projects')],
    ['Services', h('services')],
    ['Event', h('event')],
    ['Contact', h('contact')],
  ];
  return (
    <header className={`nav${open ? ' open' : ''}`}>
      <Link href="/" className="brand" aria-label="Aerox ERP home">
        <img src="/images/aerox-logo.svg" alt="" />
        AEROX <small>ERP</small>
      </Link>
      <nav className="nav-links" id="navLinks" aria-label="Primary">
        {links.map(([t, href]) => (
          <Link key={t} href={href} onClick={() => setOpen(false)}>{t}</Link>
        ))}
      </nav>
      <a href={h('contact')} className="nav-cta">Book a Demo <Arrow /></a>
      <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="navLinks" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
        </svg>
      </button>
    </header>
  );
}

/* Smooth scroll, reveal-on-enter, scroll progress vars and the docked title block. */
export function Motion({ home = true }) {
  const [sheet, setSheet] = useState({ title: 'General arrangement', stage: 'Aerox system', i: 0, n: 1, seen: [0], hide: false });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => document.body.classList.add('ready'));

    let lenis;
    if (!rm) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      const raf = (t) => {
        lenis.raf(t);
        id = requestAnimationFrame(raf);
      };
      var id = requestAnimationFrame(raf);
      document.querySelectorAll('a[href^="#"]').forEach((a) =>
        a.addEventListener('click', (e) => {
          const el = document.querySelector(a.getAttribute('href'));
          if (el) {
            e.preventDefault();
            lenis.scrollTo(el, { offset: 0 });
          }
        })
      );
    }

    const io = new IntersectionObserver(
      (ents) =>
        ents.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        }),
      { rootMargin: '0px 0px -12% 0px' }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

    const sheets = [...document.querySelectorAll('[data-sheet]')];
    const progressEls = [...document.querySelectorAll('[data-progress]')];
    const seen = new Set([0]);
    let last = -1;
    let tick;
    const onScroll = () => {
      const vh = window.innerHeight;
      progressEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
        el.style.setProperty('--p', p.toFixed(3));
        el.querySelectorAll('[data-at]').forEach((n) => n.classList.toggle('lit', p * 1.6 >= +n.dataset.at));
      });
      let cur = 0;
      sheets.forEach((s, i) => {
        if (s.getBoundingClientRect().top < vh * 0.5) cur = i;
      });
      if (cur !== last) {
        last = cur;
        seen.add(cur);
        const s = sheets[cur];
        setSheet({
          title: s.dataset.sheet,
          stage: s.dataset.stage || '',
          i: cur,
          n: sheets.length,
          seen: [...seen],
          hide: s.hasAttribute('data-hide-tb'),
        });
      }
      tick = requestAnimationFrame(onScroll);
    };
    tick = requestAnimationFrame(onScroll);

    return () => {
      cancelAnimationFrame(tick);
      if (lenis) {
        cancelAnimationFrame(id);
        lenis.destroy();
      }
      io.disconnect();
    };
  }, []);

  return (
    <aside className={`titleblock${sheet.hide ? ' hide' : ''}`} aria-label="Current sheet">
      <dl>
        <dt>Sheet {String(sheet.i + 1).padStart(2, '0')} of {String(sheet.n).padStart(2, '0')} · {sheet.stage}</dt>
        <dd>{sheet.title}</dd>
      </dl>
      <div className="revs" aria-hidden="true">
        {Array.from({ length: sheet.n }).map((_, k) => (
          <i key={k} className={k === sheet.i ? 'now' : sheet.seen.includes(k) ? 'seen' : ''} />
        ))}
      </div>
      <a href={home ? '#contact' : '/#contact'}>Book a Demo <Arrow /></a>
    </aside>
  );
}
