/* Architectural elevations, drawn in line. Decorative: callers provide the text alternative. */

const courses = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Front elevation used in the sample ad and landing page. */
export function HouseFront({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 210" className={`overflow-visible ${className}`} fill="none" aria-hidden preserveAspectRatio="xMidYMax meet">
      {/* The ground runs past the frame, so the drawing fills any width without cropping the roof. */}
      <path d="M-1200 176H1600V210H-1200z" fill="#a7b39c" />
      <path d="M92 96H308V184H92z" fill="#fbfaf6" />
      {courses(7).map((i) => (
        <path key={i} d={`M92 ${108 + i * 11}H308`} stroke="#d8cdbb" />
      ))}
      <path d="M262 34h22v40h-22z" fill="#96502f" />
      <path d="M200 22 330 100H70z" fill="#202a27" />
      {courses(6).map((i) => (
        <path key={i} d={`M${200 - (i + 1) * 18.6} ${22 + (i + 1) * 11.1}H${200 + (i + 1) * 18.6}`} stroke="#525d57" strokeWidth="1" strokeDasharray="11 2" strokeDashoffset={i % 2 ? 6 : 0} />
      ))}
      <path d="M200 22 330 100M200 22 70 100" stroke="#b96d48" strokeWidth="4" />
      <path d="M184 134h32v50h-32z" fill="#b96d48" />
      {[116, 244].map((x) => (
        <g key={x}>
          <path d={`M${x} 128h40v32h-40z`} fill="#2b3733" stroke="#202a27" strokeWidth="2" />
          <path d={`M${x + 20} 128v32M${x} 144h40`} stroke="#fbfaf6" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}

/** The job site: a re-roof in progress, shingled from the eave up. */
export function JobSite({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 380" className={className} fill="none" stroke="#a7b39c" strokeWidth="1.5" aria-hidden>
      <path d="M96 200H544V380H96z" fill="#263230" />
      {courses(13).map((i) => (
        <path key={i} d={`M96 ${214 + i * 13}H544`} strokeWidth="0.75" opacity="0.45" />
      ))}
      <path d="M176 28h44v60h-44z" fill="#202a27" />
      <path d="M170 28h56" strokeWidth="4" />
      {/* Roof deck, then the shingled part over it */}
      <path d="M118 72H522L572 200H68z" fill="#202a27" />
      {courses(3).map((i) => (
        <path key={i} d={`M${108 - i * 8} ${97 + i * 20}H${532 + i * 8}`} strokeDasharray="2 7" opacity="0.6" />
      ))}
      <path d="M68 200 98 124H350L364 143H452L466 162H557L572 200z" fill="#3a4742" />
      {courses(7).map((i) => {
        const y = 200 - i * 10.9;
        const right = [572, 568, 563, 559, 460, 446, 352][i];
        return <path key={i} d={`M${68 + (200 - y) * 0.395} ${y}H${right}`} strokeDasharray="17 2" strokeDashoffset={i % 2 ? 9 : 0} />;
      })}
      <path d="M118 72H522L572 200H68z" strokeWidth="2" />
      <path d="M60 200H580v8H60z" fill="#202a27" />
      {/* Bundles waiting on the ridge */}
      {[400, 440].map((x) => (
        <path key={x} d={`M${x} 62h32v10h-32zM${x + 3} 52h32v10h-32z`} fill="#b96d48" stroke="#202a27" />
      ))}
      {/* Crew, drawn as scale figures */}
      <g fill="#f3f0e8" stroke="none">
        <circle cx="395" cy="93" r="6.5" />
        <path d="M386 92a9 9 0 0 1 18 0z" fill="#b96d48" />
        <path d="M391 101c-10 3-14 13-13 23l-4 18h9l5-14 10 1 1 13h9l-1-21-6-6 1-8 10 9 5-5-14-12z" />
        <circle cx="504" cy="112" r="6.5" />
        <path d="M495 111a9 9 0 0 1 18 0z" fill="#b96d48" />
        <path d="M497 120h14l3 20-3 1-1 21h-6l-1-18-1 18h-6l-1-21-3-1z" />
      </g>
      {/* Ladder */}
      <path d="M606 380 556 180M622 380 572 180" stroke="#f3f0e8" strokeWidth="2" />
      {courses(11).map((i) => (
        <path key={i} d={`M${602 - i * 4.4} ${364 - i * 17.6}h16`} stroke="#f3f0e8" />
      ))}
      {[150, 400].map((x) => (
        <path key={x} d={`M${x} 248h72v62h-72zM${x + 36} 248v62M${x} 279h72`} fill="#202a27" />
      ))}
      <path d="M288 264h54v116h-54z" fill="#202a27" />
      <circle cx="332" cy="324" r="2.5" fill="#a7b39c" />
    </svg>
  );
}

/** The homeowner's place, with someone still up in the front room. */
export function Home({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 380" className={className} fill="none" stroke="#a7b39c" strokeWidth="1.5" aria-hidden>
      <path d="M84 170H312V380H84z" fill="#263230" />
      <path d="M312 254H440V380H312z" fill="#263230" />
      {courses(15).map((i) => (
        <path key={i} d={`M84 ${184 + i * 13}H312${i > 5 ? `M312 ${184 + i * 13}H440` : ""}`} strokeWidth="0.75" opacity="0.45" />
      ))}
      <path d="M198 50 334 174H62z" fill="#3a4742" strokeWidth="2" />
      {courses(9).map((i) => {
        const y = 62 + i * 12.4;
        const half = (y - 50) * 1.097;
        return <path key={i} d={`M${198 - half} ${y}H${198 + half}`} strokeDasharray="15 2" strokeDashoffset={i % 2 ? 8 : 0} />;
      })}
      {/* The missing shingles */}
      <path d="M228 111.6h32v12.4h-17v12.4h-15z" fill="#b96d48" stroke="#202a27" />
      <path d="M312 214H424L456 254H312z" fill="#3a4742" strokeWidth="2" />
      <path d="M52 174H344v8H52z" fill="#202a27" />
      {[116, 224].map((x) => (
        <path key={x} d={`M${x} 204h56v48h-56zM${x + 28} 204v48M${x} 228h56`} fill="#202a27" />
      ))}
      <path d="M112 286h92v62h-92z" fill="#b96d48" stroke="#f3f0e8" />
      <path d="M158 286v62M112 317h92" stroke="#f3f0e8" />
      <path d="M170 348v-19c0-8 5-12 11-12s11 4 11 12v19z" fill="#202a27" stroke="none" />
      <circle cx="181" cy="308" r="7" fill="#202a27" stroke="none" />
      <path d="M236 280h50v100h-50z" fill="#202a27" />
      <circle cx="277" cy="332" r="2.5" fill="#a7b39c" />
      <path d="M336 284h80v96h-80zM336 304h80M336 324h80M336 344h80M336 364h80" fill="#202a27" />
      <path d="M30 380V300M30 326l-12-13M30 316l12-12" />
      <path d="M30 312c-24 0-32-22-22-38-6-22 10-38 26-34 18-2 28 16 20 34 10 18-2 38-24 38z" fill="#2b3733" />
    </svg>
  );
}
