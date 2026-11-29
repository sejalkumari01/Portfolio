export default function SvgDefs() {
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <symbol id="br" viewBox="0 0 120 220">
          <path
            d="M64 218C58 150 50 90 60 8M60 130C48 122 40 110 38 96M61 96C72 88 80 76 82 62M59 66C50 58 46 48 46 36M62 160C74 154 84 144 88 130"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <g fill="currentColor">
            <ellipse cx="37" cy="90" rx="5.5" ry="12" transform="rotate(-10 37 90)" />
            <ellipse cx="83" cy="55" rx="5.5" ry="12" transform="rotate(12 83 55)" />
            <ellipse cx="46" cy="28" rx="5" ry="11" transform="rotate(-6 46 28)" />
            <ellipse cx="89" cy="123" rx="5.5" ry="12" transform="rotate(14 89 123)" />
            <ellipse cx="60" cy="14" rx="5" ry="12" />
            <ellipse cx="52" cy="112" rx="4" ry="9" transform="rotate(-24 52 112)" />
            <ellipse cx="72" cy="82" rx="4" ry="9" transform="rotate(26 72 82)" />
          </g>
        </symbol>
      </svg>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="capg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e0343f" />
            <stop offset="1" stopColor="#f4977a" />
          </linearGradient>
        </defs>
        <symbol id="mush" viewBox="0 0 120 140">
          <path
            d="M44 84C42 108 40 124 35 137h50c-5-13-7-29-9-53z"
            fill="#fbefe2"
            stroke="#2b2224"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M48 92c4 3 20 3 24 0M47 106c5 3 21 3 26 0"
            stroke="#e5cdbd"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M5 84C5 32 38 8 60 8s55 24 55 76c-16 10-94 10-110 0z"
            fill="url(#capg)"
            stroke="#2b2224"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <g fill="#fff6ee" opacity=".92">
            <circle cx="38" cy="44" r="7" />
            <circle cx="72" cy="28" r="6" />
            <circle cx="88" cy="58" r="8" />
            <circle cx="56" cy="64" r="5" />
            <circle cx="24" cy="70" r="4.5" />
          </g>
        </symbol>
        <symbol id="rock" viewBox="0 0 80 40">
          <path
            d="M3 38C3 18 16 4 38 4c20 0 38 12 39 34z"
            fill="#e8d4cc"
            stroke="#2b2224"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M22 28c6-8 20-8 26 0"
            fill="none"
            stroke="#c9aca4"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </symbol>
        <symbol id="grass" viewBox="0 0 40 24">
          <path
            d="M4 24C6 14 8 8 10 2M14 24c0-10 2-16 6-22M24 24c0-8 4-14 10-18M32 24c2-6 4-9 6-12"
            fill="none"
            stroke="#7fa370"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </symbol>
        <symbol id="snail" viewBox="0 0 60 44">
          <path
            d="M4 40h46c4 0 6-3 4-6-2-2-6-2-8-2"
            fill="#f4dcd0"
            stroke="#2b2224"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="22" r="15" fill="#f6b4b0" stroke="#2b2224" strokeWidth="2" />
          <path
            d="M26 22m-9 0a9 9 0 1118 0a5 5 0 11-10 0a2 2 0 114 0"
            fill="none"
            stroke="#2b2224"
            strokeWidth="1.8"
          />
          <path
            d="M52 32l3-14M56 33l6-12"
            stroke="#2b2224"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="55" cy="17" r="2" fill="#2b2224" />
          <circle cx="62" cy="20" r="2" fill="#2b2224" />
        </symbol>
      </svg>
    </>
  );
}

