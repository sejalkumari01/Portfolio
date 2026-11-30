import { useEffect, useRef, useState } from 'react';

const SKILLS = [
  {
    num: '01',
    title: 'Power BI & BI',
    desc: 'Dashboards and reporting that make the numbers easy to act on.',
    icon: <path d="M6 42h36M10 42V26h7v16M21 42V14h7v28M32 42V20h7v22" />,
    chips: [
      'Power BI',
      'DAX',
      'Power Query',
      'Data Modeling',
      'Interactive Dashboards',
      'KPI Reporting',
      'Data Visualization',
    ],
  },
  {
    num: '02',
    title: 'Data Analysis',
    desc: 'Clean, validate and interpret data to find what matters.',
    icon: (
      <path d="M10 12c0-3 6-5 14-5s14 2 14 5-6 5-14 5-14-2-14-5zM10 12v24c0 3 6 5 14 5s14-2 14-5V12M10 24c0 3 6 5 14 5s14-2 14-5" />
    ),
    chips: [
      'SQL',
      'MySQL',
      'Data Transformation',
      'Data Validation',
      'Trend Analysis',
      'Variance Analysis',
      'Business Insights',
    ],
  },
  {
    num: '03',
    title: 'Business Analysis',
    desc: 'From requirements to process maps and clear documentation.',
    icon: <path d="M12 5h17l8 8v30H12zM29 5v8h8M18 22h14M18 29h14M18 36h9" />,
    chips: [
      'Requirements Gathering',
      'Functional Specifications',
      'BRD',
      'SRS/SRD',
      'User Stories',
      'Acceptance Criteria',
      'Gap Analysis',
      'Process Mapping',
      'Root Cause Analysis',
    ],
  },
  {
    num: '04',
    title: 'Delivery',
    desc: 'Working with teams to test, track and ship.',
    icon: <path d="M8 25l10 10L40 12M8 12h8M8 40h16" />,
    chips: [
      'Stakeholder Management',
      'Agile',
      'Scrum',
      'SDLC',
      'Cross-functional Collaboration',
      'Functional Testing',
      'UAT',
      'Defect Tracking',
      'Risk and Dependency Management',
    ],
  },
];

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState(() => new Set());
  const rowRefs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const newlyVisible = [];
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.idx);
            if (!Number.isNaN(idx)) newlyVisible.push(idx);
          }
        });
        if (newlyVisible.length > 0) {
          setRevealed((prev) => {
            const next = new Set(prev);
            let changed = false;
            newlyVisible.forEach((idx) => {
              if (!next.has(idx)) {
                next.add(idx);
                changed = true;
              }
            });
            return changed ? next : prev;
          });
        }
      },
      { threshold: 0.12 }
    );

    rowRefs.current.forEach((el) => {
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  const activateRow = (idx) => {
    setActiveIndex(idx);
    setRevealed((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  };

  const toggleRow = (idx) => {
    setActiveIndex((prev) => (prev === idx ? null : idx));
    setRevealed((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  };

  const handleMouseEnter = (idx) => {
    if (window.matchMedia('(hover:hover)').matches) {
      activateRow(idx);
    }
  };

  return (
    <section id="skills">
      <div
        className="fl"
        data-d="30"
        style={{ right: '2%', top: '5%', color: '#e0626b', rotate: '12deg' }}
      >
        <svg viewBox="0 0 120 220" width="110" fill="none">
          <use href="#br" />
        </svg>
      </div>
      <div className="wrap">
        <span className="lab2 rv">WHAT I DO</span>
        <h2 className="t rv" data-w="Expertise">
          Core <i>skills</i>
        </h2>
        <p className="sub rv">
          What I bring to a project, from first conversation to final delivery.
        </p>

        <div className="skl" id="deck">
          {SKILLS.map((skill, idx) => {
            const isOn = activeIndex === idx;
            const isIn = revealed.has(idx);
            return (
              <article
                key={skill.num}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                data-idx={idx}
                className={`skr rv${isOn ? ' on' : ''}${isIn ? ' in' : ''}`}
                tabIndex={0}
                role="button"
                aria-expanded={isOn}
                onClick={() => toggleRow(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleRow(idx);
                  }
                }}
                onMouseEnter={() => handleMouseEnter(idx)}
              >
                <div className="skh">
                  <span className="sn">{skill.num}</span>
                  <i className="ic">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      {skill.icon}
                    </svg>
                  </i>
                  <h3>{skill.title}</h3>
                  <p>{skill.desc}</p>
                  <b className="pl" aria-hidden="true" />
                </div>
                <div className="skb">
                  <div className="skc">
                    {skill.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="skcta rv">
          <p>Need an analyst who can take a project from requirement to delivery?</p>
          <a className="hirebtn" href="mailto:kumaseuj@gmail.com?subject=Opportunity%20for%20Sejal">
            <i />
            Hire me &nbsp;→
          </a>
        </div>
      </div>
    </section>
  );
}

