/* Line drawing of a house. Decorative: callers provide the text alternative. */

const courses = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Front elevation used in the sample ad and landing page. */
export function HouseFront({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 210" className={`overflow-visible ${className}`} fill="none" aria-hidden preserveAspectRatio="xMidYMax meet">
      {/* The ground runs past the frame, so the drawing fills any width without cropping the roof. */}
      <path d="M-1200 176H1600V210H-1200z" fill="#cfe0f7" />
      <path d="M92 96H308V184H92z" fill="#ffffff" />
      {courses(7).map((i) => (
        <path key={i} d={`M92 ${108 + i * 11}H308`} stroke="#dfe6ef" />
      ))}
      <path d="M262 34h22v40h-22z" fill="#2456a6" />
      <path d="M200 22 330 100H70z" fill="#102a56" />
      {courses(6).map((i) => (
        <path key={i} d={`M${200 - (i + 1) * 18.6} ${22 + (i + 1) * 11.1}H${200 + (i + 1) * 18.6}`} stroke="#4a6aa3" strokeWidth="1" strokeDasharray="11 2" strokeDashoffset={i % 2 ? 6 : 0} />
      ))}
      <path d="M200 22 330 100M200 22 70 100" stroke="#3678e8" strokeWidth="4" />
      <path d="M184 134h32v50h-32z" fill="#3678e8" />
      {[116, 244].map((x) => (
        <g key={x}>
          <path d={`M${x} 128h40v32h-40z`} fill="#eaf1fa" stroke="#102a56" strokeWidth="2" />
          <path d={`M${x + 20} 128v32M${x} 144h40`} stroke="#102a56" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}
