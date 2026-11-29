import { useEffect, useRef } from 'react';

const JOURNEY_STOPS = [
  {
    id: undefined,
    className: 'jm jnow',
    tabIndex: 0,
    s: '2026-3',
    e: '',
    y: '2026',
    mw: '175px',
    kind: 'WORK · NOW',
    org: 'Zithas Technologies Pvt. Ltd.',
    role: 'Business Analyst',
    place: 'Vadodara, Gujarat',
    dates: 'Mar 2026 → Present',
    tags: ['Stakeholder management', 'Process analysis', 'Excel · Power BI · SQL'],
    bullets: [
      'Translate business needs into functional requirements, user stories, acceptance criteria, process flows, and development tasks within an Agile/Scrum environment.',
      'Collaborate with clients, developers, UI/UX designers, and QA teams to clarify requirements and align solutions with business objectives.',
      'Coordinate deliverables, dependencies, risks, and timelines across 5–6 developers; maintain BRDs, SRS/SRD, functional documentation, meeting minutes, and requirement traceability.',
      'Identify process gaps and improvement opportunities; support functional testing and UAT by validating requirements, documenting defects, and coordinating resolution.',
    ],
  },
  {
    id: undefined,
    className: 'jm',
    tabIndex: 0,
    s: '2025-1',
    e: '2026-2',
    y: '2025',
    mw: '155px',
    kind: 'WORK',
    org: 'Techspark Software Solutions Pvt. Ltd.',
    role: 'Business Analyst Intern',
    place: 'Nashik, Maharashtra',
    dates: 'Jan 2025 → Feb 2026',
    tags: ['Requirement gathering', 'Documentation', 'UAT'],
    bullets: [
      'Supported requirements gathering, functional documentation, project coordination, Excel-based data validation, reporting, and issue tracking.',
      'Participated in requirement discussions, testing activities, meeting documentation, and cross-functional follow-ups.',
    ],
  },
  {
    id: 'cert',
    className: 'jm',
    tabIndex: undefined,
    s: '2024-8',
    e: '2025-8',
    y: '2024',
    mw: '165px',
    kind: 'CERTIFICATION',
    org: 'Analytics Certification',
    role: 'Certification programme',
    place: 'Coding Ninjas',
    dates: 'Aug 2024 → Aug 2025',
    tags: ['Data analytics'],
    bullets: null,
  },
  {
    id: undefined,
    className: 'jm',
    tabIndex: 0,
    s: '2022-8',
    e: '2023-9',
    y: '2022',
    mw: '150px',
    kind: 'WORK',
    org: 'Livspace India Pvt. Ltd.',
    role: 'Interior Consultant – Sales & Client Analytics',
    place: 'Pune, Maharashtra',
    dates: 'Aug 2022 → Sep 2023',
    tags: ['Sales analytics', 'Client analytics'],
    bullets: [
      'Analyzed requirements, budgets, pricing, and order values for 21 clients; maintained sales pipeline, conversion, budget, and order-value reports.',
      'Used Excel reporting and performance trackers to compare planned budgets with final order values and coordinate with clients, vendors, and internal teams.',
    ],
  },
  {
    id: undefined,
    className: 'jm',
    tabIndex: undefined,
    s: '2020-1',
    e: '2022-12',
    y: '2020',
    mw: '170px',
    kind: 'EDUCATION',
    org: 'B.Sc. in Design',
    role: "Bachelor's degree",
    place: 'Annamalai University',
    dates: '2020 → 2023',
    tags: ['Design', 'CGPA 7.21'],
    bullets: null,
  },
];

function formatDuration(s, e) {
  const parse = (x) => (x ? x.split('-').map(Number) : null);
  const [sy, sm] = parse(s);
  const en = parse(e);
  const now = new Date();
  const st = sy * 12 + sm;
  const end = en ? en[0] * 12 + en[1] : now.getFullYear() * 12 + now.getMonth() + 1;
  const n = end - st + 1;
  return n >= 12 ? `${Math.floor(n / 12)} yr${n % 12 ? ` ${n % 12} mo` : ''}` : `${n} mo`;
}

function LandscapeStrip() {
  return (
    <svg viewBox="0 0 1600 240" width="1600" height="240" aria-hidden="true">
      <use href="#mush" x="40" y="107" width="110" height="128" />
      <use href="#grass" x="230" y="211" width="40" height="24" />
      <use href="#mush" x="330" y="153" width="70" height="82" />
      <use href="#rock" x="440" y="200" width="70" height="35" />
      <use href="#mush" x="560" y="130" width="90" height="105" />
      <use href="#grass" x="690" y="211" width="40" height="24" />
      <use href="#mush" x="800" y="146" width="76" height="89" />
      <use href="#rock" x="930" y="195" width="80" height="40" />
      <use href="#mush" x="1040" y="95" width="120" height="140" />
      <use href="#grass" x="1260" y="211" width="40" height="24" />
      <use href="#mush" x="1330" y="158" width="66" height="77" />
      <use href="#rock" x="1440" y="203" width="64" height="32" />
      <use href="#grass" x="1540" y="211" width="40" height="24" />
    </svg>
  );
}

const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.800 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.4" />
  </svg>
);

const CalIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.500" y="5" width="17" height="15.500" rx="2.500" />
    <path d="M3.500 10h17M8 3v4M16 3v4" />
  </svg>
);

export default function Journey() {
  const secRef = useRef(null);
  const pinRef = useRef(null);
  const viewRef = useRef(null);
  const bgRef = useRef(null);
  const trackRef = useRef(null);
  const grRef = useRef(null);
  const fillRef = useRef(null);
  const girlRef = useRef(null);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    const bg = bgRef.current;
    const gr = grRef.current;
    const girl = girlRef.current;
    const fill = fillRef.current;
    const view = viewRef.current;
    const sec = secRef.current;
    if (!pin || !track || !bg || !gr || !girl || !fill || !view || !sec) return;

    const ms = [...track.querySelectorAll('.jm')];
    let D = 1;
    let girlX = 200;
    let XS = [];
    let last = 0;
    let tm = 0;

    function update() {
      const r = pin.getBoundingClientRect();
      const tot = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / tot));
      const sh = p * D;
      track.style.transform = `translate3d(${-sh}px,0,0)`;
      bg.style.transform = `translate3d(${-((sh * 0.45) % 1600)}px,0,0)`;
      gr.style.setProperty('--gx', `${-sh}px`);
      fill.style.width = `${p * 100}%`;

      let b = 0;
      let bd = 1e9;
      XS.forEach((x, i) => {
        const d = Math.abs(x - sh - girlX);
        if (d < bd) {
          bd = d;
          b = i;
        }
      });
      ms.forEach((m, i) => m.classList.toggle('on', i === b && bd < 260));
      if (Math.abs(sh - last) > 0.4) {
        girl.classList.add('walk');
        clearTimeout(tm);
        tm = setTimeout(() => girl.classList.remove('walk'), 160);
      }
      last = sh;
    }

    function layout() {
      const vw = window.innerWidth;
      const mob = vw < 700;
      const gap = mob ? 300 : 440;
      const cw = mob ? 250 : 300;
      girlX = vw * 0.2;
      const X0 = girlX + (mob ? 190 : 320);

      sec.classList.toggle('jtight', window.innerHeight < 780);
      XS = ms.map((_, i) => X0 + i * gap);
      ms.forEach((m, i) => {
        if (!m.dataset.mw) m.dataset.mw = parseFloat(m.style.getPropertyValue('--mw'));
        m.style.setProperty('--cw', `${cw}px`);
        m.style.left = `${XS[i] - cw / 2}px`;
      });

      const avail = view.clientHeight - 62 - 22;
      const maxCard = Math.max(...ms.map((m) => m.querySelector('.jc').offsetHeight));
      const maxMu = Math.max(...ms.map((m) => (m.dataset.mw * 140) / 120)) * (mob ? 0.72 : 1);
      const k = Math.max(0.38, Math.min(1, (avail - maxCard - 12) / maxMu));
      ms.forEach((m) =>
        m.style.setProperty('--mw', `${(mob ? 0.72 : 1) * k * parseFloat(m.dataset.mw)}px`)
      );

      D = XS[XS.length - 1] - girlX;
      pin.style.height = `${window.innerHeight + D * 1.15}px`;
      girl.style.left = `${girlX - girl.offsetWidth / 2}px`;
      update();
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', layout);
    window.addEventListener('load', layout);
    if (document.fonts) document.fonts.ready.then(layout);
    layout();

    // Hover/focus tooltip viewport clamping
    const tooltipStops = ms.filter((m) => m.querySelector('.jx'));
    let cur = null;

    function place(m) {
      const x = m.querySelector('.jx');
      x.style.setProperty('--sx', '0px');
      const r = m.getBoundingClientRect();
      const w = x.offsetWidth;
      const l = r.left + r.width / 2 - w / 2;
      const mg = 12;
      const cl = Math.max(mg, Math.min(window.innerWidth - w - mg, l));
      x.style.setProperty('--sx', `${cl - l}px`);
    }

    const listeners = tooltipStops.map((m) => {
      const go = () => {
        cur = m;
        place(m);
      };
      const leave = () => {
        if (cur === m) cur = null;
      };
      m.addEventListener('mouseenter', go);
      m.addEventListener('focusin', go);
      m.addEventListener('mouseleave', leave);
      m.addEventListener('focusout', leave);
      return { m, go, leave };
    });

    const onScrollPlace = () => {
      if (cur) place(cur);
    };
    const onResizePlace = () => {
      if (cur) place(cur);
    };
    window.addEventListener('scroll', onScrollPlace, { passive: true });
    window.addEventListener('resize', onResizePlace);

    return () => {
      clearTimeout(tm);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', layout);
      window.removeEventListener('load', layout);
      window.removeEventListener('scroll', onScrollPlace);
      window.removeEventListener('resize', onResizePlace);
      listeners.forEach(({ m, go, leave }) => {
        m.removeEventListener('mouseenter', go);
        m.removeEventListener('focusin', go);
        m.removeEventListener('mouseleave', leave);
        m.removeEventListener('focusout', leave);
      });
    };
  }, []);

  return (
    <section ref={secRef} id="exp" className="jr">
      <div ref={pinRef} className="jr-pin" id="jrp">
        <div className="jr-st">
          <div className="wrap jr-hd">
            <span className="lab2">MY JOURNEY</span>
            <h2>
              Experience <i>&amp; education</i>
            </h2>
            <p>
              Scroll to walk along the path. Each mushroom is a stop: where I was, when, and what
              I worked with. Hover over a stop for the details.
            </p>
          </div>

          <div ref={viewRef} className="jr-view" id="jrv">
            <div ref={bgRef} className="jr-bg" id="jrbg">
              <LandscapeStrip />
              <LandscapeStrip />
            </div>

            <div ref={trackRef} className="jr-track" id="jrt">
              {JOURNEY_STOPS.map((stop) => (
                <article
                  key={stop.org}
                  id={stop.id}
                  tabIndex={stop.tabIndex}
                  className={stop.className}
                  data-s={stop.s}
                  data-e={stop.e}
                  data-y={stop.y}
                  style={{ '--mw': stop.mw }}
                >
                  {stop.bullets && (
                    <div className="jx" role="note">
                      <span className="jk">{stop.kind}</span>
                      <h3>{stop.org}</h3>
                      <p className="jr2">{stop.role}</p>
                      <p className="jp">
                        <PinIcon />
                        {stop.place}
                      </p>
                      <p className="jd">
                        <CalIcon />
                        <b>{stop.dates}</b>
                      </p>
                      <ul>
                        {stop.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="jc">
                    <span className="jk">{stop.kind}</span>
                    <h3>{stop.org}</h3>
                    <p className="jr2">{stop.role}</p>
                    <p className="jp">
                      <PinIcon />
                      {stop.place}
                    </p>
                    <p className="jd">
                      <CalIcon />
                      <b>{stop.dates}</b>
                      <em className="dur">{formatDuration(stop.s, stop.e)}</em>
                    </p>
                    <div className="jt">
                      {stop.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <svg className="jmu" viewBox="0 0 120 140" aria-hidden="true">
                    <use href="#mush" width="120" height="140" />
                  </svg>
                </article>
              ))}
            </div>

            <div ref={grRef} className="jr-gr" id="jrg">
              <div className="jr-pr">
                <i ref={fillRef} id="jrf" />
              </div>
            </div>

            <div ref={girlRef} className="jr-girl" id="jrgl">
              <svg className="jgirl" viewBox="0 0 110 170" aria-hidden="true">
                <g className="gb">
                  <g className="lg l2">
                    <rect
                      x="46"
                      y="112"
                      width="10"
                      height="46"
                      rx="5"
                      fill="#e3ae90"
                      stroke="#1a0f0d"
                      strokeWidth="2"
                    />
                    <ellipse cx="55" cy="160" rx="10" ry="5.500" fill="#2b2224" />
                  </g>
                  <g className="ar a2">
                    <rect
                      x="49"
                      y="70"
                      width="9"
                      height="36"
                      rx="4.500"
                      fill="#e3ae90"
                      stroke="#1a0f0d"
                      strokeWidth="2"
                    />
                  </g>
                  <path
                    d="M42 66h28l14 52H28z"
                    fill="#d4222f"
                    stroke="#1a0f0d"
                    strokeWidth="2.200"
                    strokeLinejoin="round"
                  />
                  <path d="M36 98h40" stroke="#a8161f" strokeWidth="3" strokeLinecap="round" />
                  <g className="lg l1">
                    <rect
                      x="58"
                      y="112"
                      width="10"
                      height="46"
                      rx="5"
                      fill="#f2c6a8"
                      stroke="#1a0f0d"
                      strokeWidth="2"
                    />
                    <ellipse cx="67" cy="160" rx="10" ry="5.500" fill="#2b2224" />
                  </g>
                  <g className="ar a1">
                    <rect
                      x="55"
                      y="70"
                      width="9"
                      height="36"
                      rx="4.500"
                      fill="#f2c6a8"
                      stroke="#1a0f0d"
                      strokeWidth="2"
                    />
                  </g>
                  <rect x="52" y="56" width="11" height="14" rx="3" fill="#f2c6a8" />
                  <ellipse
                    cx="60"
                    cy="40"
                    rx="20"
                    ry="22"
                    fill="#f6cfb5"
                    stroke="#1a0f0d"
                    strokeWidth="2"
                  />
                  <path
                    d="M79 39q6 5 0 9"
                    fill="#f6cfb5"
                    stroke="#1a0f0d"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M36 44C32 18 52 8 68 14C80 18 82 30 78 34C70 24 56 24 50 32C48 42 48 56 44 66C38 62 36 54 36 44Z"
                    fill="#2b1a17"
                    stroke="#1a0f0d"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M52 31C60 22 74 22 80 33C70 28 60 28 52 31Z"
                    fill="#2b1a17"
                    stroke="#1a0f0d"
                    strokeWidth="1.6"
                  />
                  <circle cx="50" cy="28" r="3.600" fill="#d4222f" stroke="#1a0f0d" strokeWidth="1.4" />
                  <circle cx="70" cy="40" r="2.600" fill="#1d1618" />
                  <circle cx="68" cy="48" r="4" fill="#ee8f93" opacity=".55" />
                  <path
                    d="M69 53q4 2 8-1"
                    fill="none"
                    stroke="#b85a66"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

