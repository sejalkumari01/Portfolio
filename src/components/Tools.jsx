const TOOLS = [
  {
    name: 'Excel',
    icon: (
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <rect x="9" y="3" width="20" height="26" rx="2.5" fill="#33c481" />
        <rect x="9" y="3" width="20" height="8" rx="2" fill="#21a366" />
        <rect x="9" y="19" width="20" height="10" rx="2" fill="#107c41" />
        <rect x="2" y="7" width="17" height="18" rx="2.5" fill="#185c37" />
        <path d="M6.5 11.5l8 9m0-9l-8 9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Power BI',
    icon: (
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <rect x="5" y="16" width="6" height="12" rx="1.5" fill="#e8b92f" />
        <rect x="13" y="10" width="6" height="18" rx="1.5" fill="#f2c811" />
        <rect x="21" y="3" width="6" height="25" rx="1.5" fill="#d99a00" />
      </svg>
    ),
  },
  {
    name: 'SQL',
    icon: (
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <ellipse cx="16" cy="7" rx="10" ry="4" fill="#5a7ea6" />
        <path
          d="M6 7v8c0 2.2 4.5 4 10 4s10-1.800 10-4V7c0 2.200-4.500 4-10 4S6 9.200 6 7z"
          fill="#3f6590"
        />
        <path
          d="M6 15v8c0 2.200 4.500 4 10 4s10-1.800 10-4v-8c0 2.200-4.500 4-10 4S6 17.200 6 15z"
          fill="#2c4d75"
        />
      </svg>
    ),
  },
  {
    name: 'DAX',
    icon: (
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="7" fill="#8b5a6e" />
        <text
          x="16"
          y="21.500"
          textAnchor="middle"
          fontFamily="Georgia,serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="15"
          fill="#fff"
        >
          fx
        </text>
      </svg>
    ),
  },
  {
    name: 'Power Query',
    icon: (
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <rect x="3" y="5" width="22" height="22" rx="3" fill="#7a6aa0" />
        <path d="M3 12h22M3 19.500h22M12 5v22" stroke="#fff" strokeWidth="1.500" opacity=".85" />
        <circle cx="23" cy="22" r="5" fill="#fff" stroke="#4f4175" strokeWidth="2.200" />
        <path d="M26.500 25.500L30 29" stroke="#4f4175" strokeWidth="2.600" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Agile',
    icon: (
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path
          d="M5 16a11 11 0 0118-8"
          fill="none"
          stroke="#d4222f"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M27 16a11 11 0 01-18 8"
          fill="none"
          stroke="#e08a6c"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M24 2.500v6.500h-6.500M8 29.500V23h6.500"
          fill="none"
          stroke="#d4222f"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Scrum',
    icon: (
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <circle
          cx="16"
          cy="16"
          r="11"
          fill="none"
          stroke="#2b2224"
          strokeWidth="3"
          strokeDasharray="46 23"
          strokeLinecap="round"
        />
        <path
          d="M26 6l1 7-7-1"
          fill="none"
          stroke="#2b2224"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="16" r="3.500" fill="#d4222f" />
      </svg>
    ),
  },
  {
    name: 'SDLC',
    icon: (
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <circle cx="16" cy="6" r="3.800" fill="#e0545d" />
        <circle cx="26" cy="16" r="3.800" fill="#a6a67f" />
        <circle cx="16" cy="26" r="3.800" fill="#e0545d" />
        <circle cx="6" cy="16" r="3.800" fill="#a6a67f" />
        <path
          d="M16 10v-0M21.500 9.500a9 9 0 013 3M22.500 23a9 9 0 01-3 3M10.500 22.500a9 9 0 01-3-3M9.500 9.500a9 9 0 013-3"
          stroke="#6d6d4e"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function Tools() {
  return (
    <section id="tools">
      <div className="wrap">
        <span className="lab2 rv">WHAT I WORK WITH</span>
        <h2 className="t rv" data-w="Toolkit">
          Tools <i>I use</i>
        </h2>
        <p className="sub rv">The software and ways of working I rely on, day to day.</p>
        <div className="tiles tl8 rv" id="tl8">
          {TOOLS.map((tool, index) => (
            <div className="tile" key={tool.name} style={{ '--i': index }}>
              <b className="lg">{tool.icon}</b>
              {tool.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

