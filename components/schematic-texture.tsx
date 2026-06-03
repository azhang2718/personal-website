export function SchematicTexture({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`} aria-hidden>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-[0.05]">
        <defs>
          <pattern id="schematic" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="120" y2="0" stroke="currentColor" strokeWidth="0.3"/>
            <line x1="0" y1="60" x2="120" y2="60" stroke="currentColor" strokeWidth="0.3"/>
            <line x1="0" y1="120" x2="120" y2="120" stroke="currentColor" strokeWidth="0.3"/>
            <line x1="0" y1="0" x2="0" y2="120" stroke="currentColor" strokeWidth="0.3"/>
            <line x1="60" y1="0" x2="60" y2="120" stroke="currentColor" strokeWidth="0.3"/>
            <line x1="120" y1="0" x2="120" y2="120" stroke="currentColor" strokeWidth="0.3"/>
            <path d="M45 60 H52 L54 54 L57 66 L60 54 L63 66 L66 54 L68 66 L70 60 H75" stroke="currentColor" strokeWidth="0.4" fill="none"/>
            <circle cx="45" cy="60" r="1" fill="currentColor" opacity="0.5"/>
            <circle cx="75" cy="60" r="1" fill="currentColor" opacity="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#schematic)"/>
      </svg>
    </div>
  )
}
