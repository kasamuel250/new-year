export function GoldDivider({ className = '' }) {
  return (
    <div className={`gold-divider ${className}`} aria-hidden="true">
      <span className="gold-divider-line" />
      <span className="gold-divider-gem">
        <svg viewBox="0 0 24 24">
          <path d="M12 2.5 14.4 9.6 21.5 12 14.4 14.4 12 21.5 9.6 14.4 2.5 12 9.6 9.6Z" fill="none" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      </span>
      <span className="gold-divider-line" />
    </div>
  )
}

export function TreeLineArt({ className = '' }) {
  return (
    <svg
      className={`tree-art ${className}`}
      viewBox="0 0 240 380"
      fill="none"
      aria-hidden="true"
    >
      <path d="M120 24 56 166h128L120 24Z" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path d="M120 74 72 206h96L120 74Z" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <path d="M120 124 86 250h68l-34-126Z" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <path d="M120 18v-10M120 24l4.2 11.6L136 40l-11.8 4.4L120 56l-4.2-11.6L104 40l11.8-4.4L120 24Z" stroke="currentColor" strokeWidth="1" />
      <path d="M48 306c18-12 44-18 72-18s54 6 72 18" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <path d="M120 250v124M84 374c8-30 22-48 36-52M156 374c-8-30-22-48-36-52" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
      <circle cx="96" cy="146" r="3.2" className="tree-ornament" />
      <circle cx="146" cy="176" r="2.6" className="tree-ornament" />
      <circle cx="110" cy="206" r="2.4" className="tree-ornament" />
      <circle cx="134" cy="116" r="2.8" className="tree-ornament" />
      <circle cx="84" cy="196" r="2.2" className="tree-ornament" />
      <circle cx="152" cy="132" r="2" className="tree-ornament" />
      <path d="M64 152c-12 2-22 8-30 16M176 152c12 2 22 8 30 16" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
      <path d="M58 264c-16 0-30 6-40 16M182 264c16 0 30 6 40 16" stroke="currentColor" strokeWidth="0.7" opacity="0.25" />
    </svg>
  )
}

export function WaxSeal({ size = 88, className = '' }) {
  return (
    <svg
      className={`wax-seal-svg ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxShade" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#a3263f" />
          <stop offset="55%" stopColor="#6d1428" />
          <stop offset="100%" stopColor="#3a0916" />
        </radialGradient>
      </defs>
      <path
        d="M50 6c8 0 12-4 18-1s8 10 14 13 13 4 14 11-3 13 0 20-8 12-10 19-1 15-8 19-14 1-20 5-10 9-18 9-13-5-19-8-15-2-20-8-2-14-6-20-9-10-8-18 7-11 9-18 2-15 8-20 15 0 20-4 12-9 18-9Z"
        fill="url(#waxShade)"
        stroke="#8f2038"
        strokeWidth="1.6"
      />
      <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,232,190,0.35)" strokeWidth="0.9" strokeDasharray="1.5 4" />
      <path
        d="M50 68c-10-6.8-19-14.2-19-23.4C31 37 36.4 32 43.6 32c3.2 0 5.4 1.3 6.4 3 1-1.7 3.2-3 6.4-3C63.6 32 69 37 69 44.6 69 53.8 60 61.2 50 68Z"
        fill="none"
        stroke="#f6e0b3"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M50 76v-6M44 76h12" stroke="rgba(255,232,190,0.5)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}
