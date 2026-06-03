// White doodle overlay — sparkles, crosses, cloud accents, cat, moon
// All strokes white, no fills except dot eyes — matches sky9–13 reference aesthetic
export function SkyDoodles({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      {/* ── 4-POINTED SPARKLES (✦ style) ── */}

      {/* Large sparkle — top left */}
      <path d="M130,110 L134,95 L138,110 L153,114 L138,118 L134,133 L130,118 L115,114 Z"
            stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>

      {/* Large sparkle — upper center */}
      <path d="M490,68 L494,52 L498,68 L514,72 L498,76 L494,92 L490,76 L474,72 Z"
            stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>

      {/* Large sparkle — right side */}
      <path d="M1060,155 L1065,137 L1070,155 L1088,160 L1070,165 L1065,183 L1060,165 L1042,160 Z"
            stroke="white" strokeWidth="1.6" strokeLinejoin="round"/>

      {/* Medium sparkle — left */}
      <path d="M68,380 L71,369 L74,380 L85,383 L74,386 L71,397 L68,386 L57,383 Z"
            stroke="white" strokeWidth="1.3" strokeLinejoin="round"/>

      {/* Medium sparkle — center sky */}
      <path d="M640,195 L643,185 L646,195 L656,198 L646,201 L643,211 L640,201 L630,198 Z"
            stroke="white" strokeWidth="1.3" strokeLinejoin="round"/>

      {/* Medium sparkle — right mid */}
      <path d="M1080,390 L1083,380 L1086,390 L1096,393 L1086,396 L1083,406 L1080,396 L1070,393 Z"
            stroke="white" strokeWidth="1.3" strokeLinejoin="round"/>

      {/* Small sparkle — upper right area */}
      <path d="M880,82 L882,74 L884,82 L892,84 L884,86 L882,94 L880,86 L872,84 Z"
            stroke="white" strokeWidth="1.2" strokeLinejoin="round"/>

      {/* Small sparkle — bottom left area */}
      <path d="M240,620 L242,613 L244,620 L251,622 L244,624 L242,631 L240,624 L233,622 Z"
            stroke="white" strokeWidth="1.2" strokeLinejoin="round"/>

      {/* Tiny sparkle */}
      <path d="M760,500 L762,494 L764,500 L770,502 L764,504 L762,510 L760,504 L754,502 Z"
            stroke="white" strokeWidth="1.1" strokeLinejoin="round"/>

      {/* Tiny sparkle — lower right */}
      <path d="M980,590 L982,584 L984,590 L990,592 L984,594 L982,600 L980,594 L974,592 Z"
            stroke="white" strokeWidth="1.1" strokeLinejoin="round"/>

      {/* ── + CROSS MARKS ── */}

      <line x1="330" y1="148" x2="330" y2="164" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="322" y1="156" x2="338" y2="156" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>

      <line x1="810" y1="220" x2="810" y2="234" stroke="white" strokeWidth="1.3" strokeLinecap="round"/>
      <line x1="803" y1="227" x2="817" y2="227" stroke="white" strokeWidth="1.3" strokeLinecap="round"/>

      <line x1="1010" y1="310" x2="1010" y2="322" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="1004" y1="316" x2="1016" y2="316" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>

      <line x1="180" y1="510" x2="180" y2="522" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="174" y1="516" x2="186" y2="516" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>

      <line x1="570" y1="420" x2="570" y2="432" stroke="white" strokeWidth="1.1" strokeLinecap="round"/>
      <line x1="564" y1="426" x2="576" y2="426" stroke="white" strokeWidth="1.1" strokeLinecap="round"/>

      {/* ── CLOUD ACCENT SQUIGGLES ── */}
      {/* Loose hand-drawn curves that trace/highlight imaginary cloud edges */}

      {/* Accent line — traces upper cloud mass */}
      <path d="M80,460 C120,440 180,420 240,435 C300,450 340,430 400,418"
            stroke="white" strokeWidth="1.6" strokeLinecap="round"/>

      {/* Accent line — lower cloud bump */}
      <path d="M320,660 C370,640 430,625 500,638 C560,650 610,632 660,618"
            stroke="white" strokeWidth="1.5" strokeLinecap="round"/>

      {/* Shorter cloud trace — right side */}
      <path d="M820,460 C870,448 930,440 980,452"
            stroke="white" strokeWidth="1.4" strokeLinecap="round"/>

      {/* Small cloud bump accent */}
      <path d="M700,360 C720,348 748,344 772,354 C796,364 820,358 840,348"
            stroke="white" strokeWidth="1.3" strokeLinecap="round"/>

      {/* Wiggly floating line */}
      <path d="M430,300 C460,292 480,308 510,298 C540,288 560,302 590,296"
            stroke="white" strokeWidth="1.2" strokeLinecap="round"/>

      {/* ── CAT FACE ── */}
      <g transform="translate(860, 340)" stroke="white" strokeLinecap="round" strokeLinejoin="round">
        {/* Ears */}
        <path d="M-18,-22 L-13,-6 L-4,-18 Z" strokeWidth="1.5"/>
        <path d="M4,-18 L13,-6 L18,-22 Z" strokeWidth="1.5"/>
        {/* Head */}
        <ellipse cx="0" cy="0" rx="17" ry="15" strokeWidth="1.6"/>
        {/* Eyes */}
        <circle cx="-6" cy="-2" r="2.2" fill="white" stroke="none"/>
        <circle cx="6" cy="-2" r="2.2" fill="white" stroke="none"/>
        {/* Nose */}
        <path d="M-2,4 L0,7 L2,4" strokeWidth="1.2"/>
        {/* Mouth */}
        <path d="M-4,8 Q0,12 4,8" strokeWidth="1.2"/>
        {/* Whiskers left */}
        <line x1="-18" y1="2" x2="-8" y2="3" strokeWidth="1"/>
        <line x1="-18" y1="6" x2="-8" y2="5" strokeWidth="1"/>
        {/* Whiskers right */}
        <line x1="8" y1="3" x2="18" y2="2" strokeWidth="1"/>
        <line x1="8" y1="5" x2="18" y2="6" strokeWidth="1"/>
        {/* ? above head — like ref sky11's bunny */}
        <text x="26" y="-20" fill="white" fontSize="14" fontFamily="serif" stroke="none">?</text>
      </g>

      {/* ── CRESCENT MOON ── */}
      <path d="M1120,480 C1108,468 1108,448 1120,436 C1100,440 1090,460 1100,476 C1106,486 1114,490 1120,488 Z"
            stroke="white" strokeWidth="1.5" fill="none"/>

      {/* ── SMALL FLOATING DOTS ── */}
      <circle cx="420" cy="130" r="2.5" fill="white"/>
      <circle cx="920" cy="270" r="2" fill="white"/>
      <circle cx="150" cy="290" r="2" fill="white"/>
      <circle cx="680" cy="520" r="2" fill="white"/>
      <circle cx="1050" cy="220" r="1.8" fill="white"/>
      <circle cx="350" cy="460" r="1.8" fill="white"/>
    </svg>
  )
}
