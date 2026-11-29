import { useEffect, useRef, useState } from 'react';
import SvgDefs from './components/SvgDefs';
import Header from './components/Header';
import Hero from './components/Hero';
import Tools from './components/Tools';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GalleryModal from './components/GalleryModal';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const galOpenRef = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));

    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const onPointerMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener('pointermove', onPointerMove);

    const fl = [...document.querySelectorAll('[data-d]')];
    const eyes = [...document.querySelectorAll('.eyes')];
    const bar = document.getElementById('bar');
    const pdv = [...document.querySelectorAll('.pdiv')];
    const chs = [...document.querySelectorAll('.ch')];
    const rl = [...document.querySelectorAll('#prail a')];
    const prail = document.getElementById('prail');
    const projSec = document.getElementById('projects');
    const lns = [...document.querySelectorAll('.lane')];
    const deck = document.getElementById('deck');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

    function tick() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      cx += (mx - w / 2 - cx) * 0.07;
      cy += (my - h / 2 - cy) * 0.07;

      if (!reducedMotion) {
        fl.forEach((e) => {
          const d = +e.dataset.d;
          e.style.transform = `translate3d(${(cx / w) * d * 2}px,${(cy / h) * d * 2}px,0)`;
        });
      }

      eyes.forEach((g) => {
        const r = g.ownerSVGElement.getBoundingClientRect();
        const dx = Math.max(-1, Math.min(1, (mx - r.left - r.width / 2) / 200)) * 3;
        const dy = Math.max(-1, Math.min(1, (my - r.top - r.height / 2) / 200)) * 2.5;
        g.setAttribute('transform', `translate(${dx} ${dy})`);
      });

      if (projSec && prail) {
        const ps = projSec.getBoundingClientRect();
        prail.classList.toggle('show', ps.top < h * 0.45 && ps.bottom > h * 0.55);
        let best = 0;
        let bd = 1e9;
        chs.forEach((c, i) => {
          const r = c.getBoundingClientRect();
          const m = r.top + r.height / 2 - h / 2;
          c.style.setProperty('--p', Math.max(-1.2, Math.min(1.2, m / h)).toFixed(3));
          if (Math.abs(m) < bd) {
            bd = Math.abs(m);
            best = i;
          }
        });
        rl.forEach((a, i) => a.classList.toggle('on', i === best));
      }

      pdv.forEach((d) => {
        const r = d.getBoundingClientRect();
        d.style.setProperty('--q', ((r.top + r.height / 2 - h / 2) / h).toFixed(3));
      });

      if (deck) {
        const d = deck.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (h * 0.92 - d.top) / (h * 0.5)));
        deck.style.setProperty('--s', (x * x * (3 - 2 * x)).toFixed(3));
      }

      lns.forEach((l) => {
        const r = l.getBoundingClientRect();
        l.style.setProperty('--q', ((r.top + r.height / 2 - h / 2) / h).toFixed(3));
      });

      if (bar) {
        const scrollable = Math.max(1, document.body.scrollHeight - h);
        bar.style.width = `${(window.scrollY / scrollable) * 100}%`;
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <SvgDefs />
      <Header />
      <Hero />
      <Tools />
      <About />
      <Skills />
      <Projects onOpenGallery={() => setGalleryOpen(true)} galOpenRef={galOpenRef} />
      <GalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        openerRef={galOpenRef}
      />
      <Journey />
      <Contact />
      <Footer />
    </>
  );
}

