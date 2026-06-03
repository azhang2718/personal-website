export function MetalheartStreak({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      {/* ─────────────────────────────────────────────────────────────
          LARGE CLOSED BLADE / WING SHAPES
          Two-edge bezier paths that form thin lens shapes —
          the main structural forms in the reference collages
      ───────────────────────────────────────────────────────────── */}

      {/* Primary wing — dominant upper-right sweep */}
      <path d="M420,500 C580,340 820,180 1120,50 C1080,120 800,280 600,440Z"
            stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.05" opacity="0.55"/>

      {/* Second right blade — longer, thinner, slightly above first */}
      <path d="M420,500 C640,300 920,140 1200,30 C1160,100 860,260 650,470Z"
            stroke="currentColor" strokeWidth="0.7" fill="currentColor" fillOpacity="0.04" opacity="0.45"/>

      {/* Upper-left wing */}
      <path d="M420,500 C300,360 160,240 -40,100 C0,160 160,290 310,430Z"
            stroke="currentColor" strokeWidth="0.75" fill="currentColor" fillOpacity="0.04" opacity="0.42"/>

      {/* Upward spike — narrow, central */}
      <path d="M420,500 C440,350 435,180 418,20 C422,100 432,320 425,490Z"
            stroke="currentColor" strokeWidth="0.65" fill="currentColor" fillOpacity="0.035" opacity="0.4"/>

      {/* Lower-right sweep */}
      <path d="M420,500 C580,570 800,620 1100,680 C1060,640 800,580 590,540Z"
            stroke="currentColor" strokeWidth="0.6" fill="currentColor" fillOpacity="0.03" opacity="0.36"/>

      {/* Lower-left sweep */}
      <path d="M420,500 C280,600 120,680 -80,780 C-40,720 140,640 300,560Z"
            stroke="currentColor" strokeWidth="0.55" fill="currentColor" fillOpacity="0.03" opacity="0.32"/>

      {/* Wild S-curve blade — hooks up then right unexpectedly */}
      <path d="M420,500 C540,350 440,200 640,100 C620,160 500,310 470,480Z"
            stroke="currentColor" strokeWidth="0.6" fill="currentColor" fillOpacity="0.03" opacity="0.38"/>

      {/* Counter-curve blade — mirrors the S into upper-left */}
      <path d="M420,500 C260,370 360,220 180,100 C200,170 340,330 400,490Z"
            stroke="currentColor" strokeWidth="0.55" fill="currentColor" fillOpacity="0.025" opacity="0.35"/>

      {/* Flat right slice — almost horizontal */}
      <path d="M420,500 C600,460 840,440 1200,450 C1180,475 880,480 620,495Z"
            stroke="currentColor" strokeWidth="0.5" fill="currentColor" fillOpacity="0.025" opacity="0.3"/>

      {/* ─────────────────────────────────────────────────────────────
          OPEN SWEEPING CURVES — medium weight, spread wide
      ───────────────────────────────────────────────────────────── */}

      <path d="M420,500 C540,380 700,300 900,250" stroke="currentColor" strokeWidth="0.55" opacity="0.35"/>
      <path d="M420,500 C320,400 200,340 40,300"  stroke="currentColor" strokeWidth="0.5"  opacity="0.3"/>
      <path d="M420,500 C480,360 600,290 780,260" stroke="currentColor" strokeWidth="0.45" opacity="0.32"/>
      <path d="M420,500 C360,400 260,350 100,320" stroke="currentColor" strokeWidth="0.42" opacity="0.28"/>
      <path d="M420,500 C560,440 760,410 1000,390" stroke="currentColor" strokeWidth="0.42" opacity="0.28"/>
      <path d="M420,500 C500,560 620,600 800,620" stroke="currentColor" strokeWidth="0.4"  opacity="0.25"/>
      <path d="M420,500 C320,560 200,600 20,630"  stroke="currentColor" strokeWidth="0.38" opacity="0.22"/>
      <path d="M420,500 C500,420 620,360 780,320" stroke="currentColor" strokeWidth="0.38" opacity="0.28"/>
      <path d="M420,500 C380,400 300,348 160,316" stroke="currentColor" strokeWidth="0.35" opacity="0.24"/>
      <path d="M420,500 C480,460 580,434 740,418" stroke="currentColor" strokeWidth="0.35" opacity="0.24"/>

      {/* ─────────────────────────────────────────────────────────────
          WILD S-CURVES — direction reversals for organic chaos
      ───────────────────────────────────────────────────────────── */}

      <path d="M420,500 C520,340 380,180 560,80"  stroke="currentColor" strokeWidth="0.55" opacity="0.35"/>
      <path d="M420,500 C280,360 380,200 220,80"  stroke="currentColor" strokeWidth="0.5"  opacity="0.3"/>
      <path d="M420,500 C560,580 440,680 580,760" stroke="currentColor" strokeWidth="0.45" opacity="0.25"/>
      <path d="M420,500 C600,420 720,540 920,460" stroke="currentColor" strokeWidth="0.45" opacity="0.28"/>
      <path d="M420,500 C220,440 120,560 -60,480" stroke="currentColor" strokeWidth="0.4"  opacity="0.22"/>
      <path d="M420,500 C500,320 380,200 480,80"  stroke="currentColor" strokeWidth="0.42" opacity="0.3"/>
      <path d="M420,500 C340,320 460,180 360,40"  stroke="currentColor" strokeWidth="0.4"  opacity="0.28"/>
      <path d="M420,500 C600,540 680,420 880,480" stroke="currentColor" strokeWidth="0.38" opacity="0.25"/>

      {/* ─────────────────────────────────────────────────────────────
          SHORT ANGULAR SHARDS — close-range splinters
      ───────────────────────────────────────────────────────────── */}

      <path d="M420,500 C455,458 498,424 538,375" stroke="currentColor" strokeWidth="0.42" opacity="0.35"/>
      <path d="M420,500 C385,458 342,424 302,378" stroke="currentColor" strokeWidth="0.38" opacity="0.32"/>
      <path d="M420,500 C454,538 484,572 512,618" stroke="currentColor" strokeWidth="0.35" opacity="0.28"/>
      <path d="M420,500 C386,538 356,572 328,618" stroke="currentColor" strokeWidth="0.32" opacity="0.25"/>
      <path d="M420,500 C448,474 482,450 522,420" stroke="currentColor" strokeWidth="0.32" opacity="0.3"/>
      <path d="M420,500 C392,474 358,450 318,420" stroke="currentColor" strokeWidth="0.3"  opacity="0.28"/>
      <path d="M420,500 C438,482 460,466 492,446" stroke="currentColor" strokeWidth="0.28" opacity="0.28"/>
      <path d="M420,500 C402,482 380,466 348,446" stroke="currentColor" strokeWidth="0.28" opacity="0.25"/>
      <path d="M420,500 C444,508 472,514 518,520" stroke="currentColor" strokeWidth="0.26" opacity="0.22"/>
      <path d="M420,500 C428,514 440,530 458,556" stroke="currentColor" strokeWidth="0.25" opacity="0.22"/>

      {/* ─────────────────────────────────────────────────────────────
          DENSE SCRIBBLE TANGLE — overlapping loops at the origin,
          like the chaotic cluster in reference02
      ───────────────────────────────────────────────────────────── */}

      <path d="M416,490 C408,474 420,460 436,472 C452,484 448,504 430,508 C414,512 404,498 412,486"
            stroke="currentColor" strokeWidth="0.3" opacity="0.32"/>
      <path d="M430,508 C446,496 458,476 444,462 C430,448 412,462 412,480 C412,498 426,510 440,506"
            stroke="currentColor" strokeWidth="0.26" opacity="0.28"/>
      <path d="M410,496 C398,480 404,462 422,458 C440,454 452,470 444,488 C436,506 418,512 412,502"
            stroke="currentColor" strokeWidth="0.24" opacity="0.25"/>
      <path d="M432,486 C446,472 460,464 456,448 C452,432 436,438 428,456 C420,474 428,490 440,490"
            stroke="currentColor" strokeWidth="0.22" opacity="0.22"/>
      <path d="M414,508 C402,496 406,478 422,474 C438,470 448,486 440,502 C432,518 416,520 410,510"
            stroke="currentColor" strokeWidth="0.2" opacity="0.2"/>
      <path d="M426,492 C438,478 452,474 450,460 C448,446 432,450 424,466"
            stroke="currentColor" strokeWidth="0.2" opacity="0.18"/>
      <path d="M418,480 C428,466 444,464 442,480 C440,496 424,502 418,494"
            stroke="currentColor" strokeWidth="0.18" opacity="0.18"/>

      {/* Tiny splinter fragments near origin */}
      <path d="M446,472 L456,462" stroke="currentColor" strokeWidth="0.22" opacity="0.2"/>
      <path d="M460,482 L472,470" stroke="currentColor" strokeWidth="0.2"  opacity="0.18"/>
      <path d="M438,516 L444,528" stroke="currentColor" strokeWidth="0.2"  opacity="0.16"/>
      <path d="M404,514 L396,526" stroke="currentColor" strokeWidth="0.18" opacity="0.15"/>
      <path d="M464,496 L478,500" stroke="currentColor" strokeWidth="0.18" opacity="0.15"/>
      <path d="M400,476 L388,468" stroke="currentColor" strokeWidth="0.18" opacity="0.15"/>

      {/* ─────────────────────────────────────────────────────────────
          FINE HAIRLINES — ghostly rays to canvas edges
      ───────────────────────────────────────────────────────────── */}

      <line x1="420" y1="500" x2="1200" y2="200" stroke="currentColor" strokeWidth="0.18" opacity="0.12"/>
      <line x1="420" y1="500" x2="1100" y2="0"   stroke="currentColor" strokeWidth="0.15" opacity="0.1"/>
      <line x1="420" y1="500" x2="1200" y2="580" stroke="currentColor" strokeWidth="0.15" opacity="0.1"/>
      <line x1="420" y1="500" x2="0"    y2="120" stroke="currentColor" strokeWidth="0.15" opacity="0.1"/>
      <line x1="420" y1="500" x2="0"    y2="580" stroke="currentColor" strokeWidth="0.15" opacity="0.1"/>
      <line x1="420" y1="500" x2="480"  y2="800" stroke="currentColor" strokeWidth="0.15" opacity="0.1"/>
      <line x1="420" y1="500" x2="200"  y2="800" stroke="currentColor" strokeWidth="0.13" opacity="0.09"/>
      <line x1="420" y1="500" x2="440"  y2="0"   stroke="currentColor" strokeWidth="0.13" opacity="0.09"/>
      <line x1="420" y1="500" x2="700"  y2="800" stroke="currentColor" strokeWidth="0.12" opacity="0.08"/>
      <line x1="420" y1="500" x2="900"  y2="800" stroke="currentColor" strokeWidth="0.12" opacity="0.08"/>

      {/* Focal origin node */}
      <circle cx="420" cy="500" r="2"  fill="currentColor" opacity="0.18"/>
      <circle cx="420" cy="500" r="7"  stroke="currentColor" strokeWidth="0.25" opacity="0.06"/>
    </svg>
  )
}
