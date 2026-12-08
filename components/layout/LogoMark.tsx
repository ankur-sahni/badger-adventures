// Peak with a gold snowcap: first light on an unclimbed summit. Drawn on a 120 x 100 grid.
export const logoPaths = {
  peak: "M0 100 L28 58 L36 66 L60 8 L78 40 L84 35 L120 100 Z",
  shadedFace: "M60 8 L78 40 L84 35 L120 100 L72 100 L64 50 Z",
  snowcap: "M60 8 L47.6 38 L53 32 L56 41 L61 31 L65 39 L70 33 L76.9 38 Z",
  snowcapShade: "M60 8 L76.9 38 L70 33 L65 39 L62.7 36 Z",
};

export function LogoMark({ className = "", shade = "#a9c8dc" }: { className?: string; shade?: string }) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden className={className}>
      <path fill="currentColor" d={logoPaths.peak} />
      <path fill={shade} opacity="0.5" d={logoPaths.shadedFace} />
      <path fill="#c9a24b" d={logoPaths.snowcap} />
      <path fill="#a7843a" d={logoPaths.snowcapShade} />
    </svg>
  );
}
