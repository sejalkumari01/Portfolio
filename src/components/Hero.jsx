import { useEffect, useRef } from 'react';

const CUBES = [
  { id: 'cu1', left: 'DAX', right: 'SQL' },
  { id: 'cu2', left: 'BI', right: 'Xl' },
  { id: 'cu3', left: '', right: '' },
  { id: 'cu4', left: '', right: '' },
];

export default function Hero() {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ew = [...svg.querySelectorAll('.ew')];
    const pu = [...svg.querySelectorAll('.pup')];
    const ft = svg.querySelector('.feat');
    if (ew.length < 2 || !ft) return;

    let mx = null;
    let my = null;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    const rm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

    function aim() {
      if (mx == null) {
        tx = 0;
        ty = 0;
        return;
      }
      const a = ew[0].getBoundingClientRect();
      const b = ew[1].getBoundingClientRect();
      const ox = (a.left + a.width / 2 + b.left + b.width / 2) / 2;
      const oy = (a.top + a.height / 2 + b.top + b.height / 2) / 2;
      const dx = mx - ox;
      const dy = my - oy;
      const d = Math.hypot(dx, dy) || 1;
      const m = Math.min(1, d / Math.max(160, window.innerWidth * 0.3));
      tx = (dx / d) * m;
      ty = (dy / d) * m;
    }

    function draw() {
      cx += (tx - cx) * (rm ? 1 : 0.18);
      cy += (ty - cy) * (rm ? 1 : 0.18);
      pu.forEach((p) =>
        p.setAttribute('transform', `translate(${(cx * 13).toFixed(2)} ${(cy * 10).toFixed(2)})`)
      );
      ft.setAttribute('transform', `translate(${(cx * 4).toFixed(2)} ${(cy * 3).toFixed(2)})`);
      raf =
        Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(draw) : 0;
    }

    function kick() {
      if (!raf) raf = requestAnimationFrame(draw);
    }

    const onPointerMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      aim();
      kick();
    };
    const onMouseLeave = () => {
      mx = null;
      aim();
      kick();
    };
    const onResize = () => {
      aim();
      kick();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handleGoTools = (e) => {
    e.preventDefault();
    const toolsEl = document.getElementById('tools');
    if (toolsEl) {
      toolsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      document.getElementById('tl8')?.classList.add('in');
    }, 350);
  };

  return (
    <section id="home" className="hh">
      <div className="hh-in">
        <div className="hh-head">
          <span className="hh-lab">/Business Analyst/</span>
          <h1 className="hh-h">
            <span>Hi, I’m</span> <span>Sejal Kumari</span>
          </h1>
          <svg className="hh-sp" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 0c.8 6.600 4.400 10.200 12 12-7.600 1.800-11.200 5.400-12 12-.8-6.600-4.400-10.200-12-12C7.600 10.200 11.200 6.600 12 0z"
              fill="#d4222f"
            />
          </svg>
        </div>

        <div className="hh-stage">
          <div className="hh-cap">
            <svg
              ref={svgRef}
              id="hvAv"
              viewBox="0 0 920 210"
              preserveAspectRatio="xMidYMax slice"
              role="img"
              aria-label="Illustration of Sejal peeking over a ledge; her eyes follow your cursor"
            >
              <defs>
                <linearGradient id="hvh" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#8a5532" />
                  <stop offset="1" stopColor="#5f3520" />
                </linearGradient>
                <clipPath id="hvc0">
                  <ellipse cx="405" cy="112" rx="40" ry="36" />
                </clipPath>
                <clipPath id="hvc1">
                  <ellipse cx="515" cy="112" rx="40" ry="36" />
                </clipPath>
              </defs>
              <path
                d="M312 230 C292 120 308 36 372 6 C412 -10 508 -10 548 6 C612 36 628 120 608 230Z"
                fill="url(#hvh)"
              />
              <g
                stroke="#4f2b18"
                strokeWidth="2"
                fill="none"
                opacity=".45"
                strokeLinecap="round"
              >
                <path d="M322 220 C312 160 316 100 330 60" />
                <path d="M338 224 C328 170 330 120 342 80" />
                <path d="M598 220 C608 160 604 100 590 60" />
                <path d="M582 224 C592 170 590 120 578 80" />
              </g>
              <ellipse cx="338" cy="125" rx="11" ry="18" fill="#f1bd95" />
              <ellipse cx="582" cy="125" rx="11" ry="18" fill="#f1bd95" />
              <circle cx="333" cy="152" r="8" fill="none" stroke="#e5a52c" strokeWidth="3.2" />
              <circle cx="587" cy="152" r="8" fill="none" stroke="#e5a52c" strokeWidth="3.2" />
              <path
                d="M338 120 C338 40 392 0 460 0 C528 0 582 40 582 120 C582 190 530 235 460 235 C390 235 338 190 338 120Z"
                fill="#f9d0a9"
              />
              <g className="feat">
                <ellipse cx="368" cy="160" rx="27" ry="17" fill="#f29c86" opacity=".5" />
                <ellipse cx="552" cy="160" rx="27" ry="17" fill="#f29c86" opacity=".5" />
                <ellipse className="ew" cx="405" cy="112" rx="40" ry="36" fill="#fff" />
                <ellipse className="ew" cx="515" cy="112" rx="40" ry="36" fill="#fff" />
                <g clipPath="url(#hvc0)">
                  <g className="pup">
                    <circle cx="405" cy="112" r="27" fill="#6b3f22" />
                    <circle cx="405" cy="112" r="15" fill="#241410" />
                    <path
                      d="M397 95 Q398.500 102 406 103.500 Q398.500 105 397 112 Q395.500 105 388 103.500 Q395.500 102 397 95Z"
                      fill="#fff"
                    />
                    <circle cx="414" cy="123" r="3.400" fill="#fff" opacity=".85" />
                  </g>
                </g>
                <g clipPath="url(#hvc1)">
                  <g className="pup">
                    <circle cx="515" cy="112" r="27" fill="#6b3f22" />
                    <circle cx="515" cy="112" r="15" fill="#241410" />
                    <path
                      d="M507 95 Q508.500 102 516 103.500 Q508.500 105 507 112 Q505.500 105 498 103.500 Q505.500 102 507 95Z"
                      fill="#fff"
                    />
                    <circle cx="524" cy="123" r="3.400" fill="#fff" opacity=".85" />
                  </g>
                </g>
                <path
                  d="M364 108 Q405 60 446 108"
                  stroke="#241410"
                  strokeWidth="5.500"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M366 105 l-12 -4 M372 92 l-11 -8 M386 78 l-6 -11"
                  stroke="#241410"
                  strokeWidth="3.200"
                  strokeLinecap="round"
                />
                <path
                  d="M474 108 Q515 60 556 108"
                  stroke="#241410"
                  strokeWidth="5.500"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M554 105 l12 -4 M548 92 l11 -8 M534 78 l6 -11"
                  stroke="#241410"
                  strokeWidth="3.200"
                  strokeLinecap="round"
                />
                <path
                  d="M368 58 Q404 40 440 56"
                  stroke="#6b3f26"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M480 56 Q516 40 552 58"
                  stroke="#6b3f26"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M450 157 Q460 165 470 157"
                  stroke="#d3946f"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <ellipse cx="460" cy="190" rx="12" ry="9" fill="#ee8c80" />
                <ellipse cx="457" cy="187" rx="4" ry="3" fill="#f8b9ad" />
              </g>
              <path
                d="M336 132 C334 40 386 -8 460 -8 C534 -8 586 40 584 132 C570 92 544 66 508 58 C482 54 466 40 460 22 C454 40 438 54 412 58 C376 66 350 92 336 132Z"
                fill="url(#hvh)"
              />
              <g
                stroke="#4f2b18"
                strokeWidth="2"
                fill="none"
                opacity=".45"
                strokeLinecap="round"
              >
                <path d="M440 14 C410 20 372 44 352 100" />
                <path d="M430 30 C402 38 376 60 360 100" />
                <path d="M480 14 C510 20 548 44 568 100" />
                <path d="M490 30 C518 38 544 60 560 100" />
              </g>
              <g fill="#f6c9a0" stroke="#d99f7b" strokeWidth="3">
                <rect x="268" y="176" width="24" height="60" rx="12" transform="rotate(-8 280 206)" />
                <rect
                  x="296"
                  y="164"
                  width="25"
                  height="72"
                  rx="12.500"
                  transform="rotate(-3 308 206)"
                />
                <rect
                  x="326"
                  y="162"
                  width="25"
                  height="74"
                  rx="12.500"
                  transform="rotate(2 338 206)"
                />
                <rect
                  x="355"
                  y="172"
                  width="23"
                  height="64"
                  rx="11.500"
                  transform="rotate(8 366 206)"
                />
                <rect
                  x="542"
                  y="172"
                  width="23"
                  height="64"
                  rx="11.500"
                  transform="rotate(-8 553 206)"
                />
                <rect
                  x="569"
                  y="162"
                  width="25"
                  height="74"
                  rx="12.500"
                  transform="rotate(-2 581 206)"
                />
                <rect
                  x="599"
                  y="164"
                  width="25"
                  height="72"
                  rx="12.500"
                  transform="rotate(3 611 206)"
                />
                <rect x="628" y="176" width="24" height="60" rx="12" transform="rotate(8 640 206)" />
              </g>
              <g stroke="#d99f7b" strokeWidth="2.600" strokeLinecap="round" fill="none">
                <path d="M274 192 q6 4 12 0 M302 182 q6 4 13 0 M331 180 q6 4 13 0 M360 188 q6 4 12 0 M548 188 q6 4 12 0 M575 180 q6 4 13 0 M605 182 q6 4 13 0 M634 192 q6 4 12 0" />
              </g>
            </svg>
          </div>

          {CUBES.map((cube) => (
            <svg
              key={cube.id}
              className={`hh-cube ${cube.id}`}
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={`cg-t${cube.id}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff" />
                  <stop offset="1" stopColor="#fdeeee" />
                </linearGradient>
                <linearGradient id={`cg-l${cube.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f8d6d6" />
                  <stop offset="1" stopColor="#ee9f9f" />
                </linearGradient>
                <linearGradient id={`cg-r${cube.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ee9f9f" />
                  <stop offset="1" stopColor="#c75f69" />
                </linearGradient>
              </defs>
              <path d="M50 8 L90 28 L50 48 L10 28Z" fill={`url(#cg-t${cube.id})`} />
              <path d="M10 28 L50 48 L50 94 L10 74Z" fill={`url(#cg-l${cube.id})`} />
              <path d="M50 48 L90 28 L90 74 L50 94Z" fill={`url(#cg-r${cube.id})`} />
              <path
                d="M50 8 L90 28 L90 74 L50 94 L10 74 L10 28Z M10 28 L50 48 L90 28 M50 48 V94"
                fill="none"
                stroke="#fff"
                strokeOpacity=".85"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <g
                fill="#fff"
                fontFamily="Jost,system-ui,sans-serif"
                fontWeight="600"
                fontSize="17"
                textAnchor="middle"
              >
                <text transform="matrix(1 .5 0 1 10 28)" x="20" y="31">
                  {cube.left}
                </text>
                <text transform="matrix(1 -.5 0 1 50 48)" x="20" y="31">
                  {cube.right}
                </text>
              </g>
            </svg>
          ))}
        </div>

        <span className="hh-wel">/Welcome/</span>
        <div className="hh-foot">
          <div className="hh-l">
            <a className="hh-btn" id="goTools" href="#tools" onClick={handleGoTools}>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
              Start exploring
            </a>
            <a className="hh-mail" href="mailto:kumaseuj@gmail.com">
              kumaseuj@gmail.com
            </a>
          </div>
          <a
            className="hh-r"
            href="https://github.com/sejalkumari01"
            target="_blank"
            rel="noopener"
          >
            github.com/sejalkumari01
          </a>
        </div>
      </div>
    </section>
  );
}

