export const glassCard = {
  background: "rgba(255,255,255,0.05)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 0 0 0.5px rgba(255,255,255,0.08)",
  backdropFilter: "blur(50px)",
  WebkitBackdropFilter: "blur(50px)",
} as const;

export const glassCardElevated = {
  background: "rgba(255,255,255,0.05)",
  boxShadow: "inset 0 1px 0 rgba(77,218,255,0.3), 0 0 0 0.5px rgba(77,218,255,0.12)",
  backdropFilter: "blur(50px)",
  WebkitBackdropFilter: "blur(50px)",
} as const;

export const navGlass = {
  background: "rgba(10, 15, 25, 0.72)",
  boxShadow: [
    "inset 0 1px 0 rgba(255,255,255,0.16)",
    "inset 0 -1px 0 rgba(255,255,255,0.06)",
    "0 0 0 0.5px rgba(255,255,255,0.1)",
    "0 8px 32px rgba(0,0,0,0.4)",
  ].join(", "),
  backdropFilter: "blur(20px) saturate(180%)",
  WebkitBackdropFilter: "blur(20px) saturate(180%)",
} as const;

export const GRAIN = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.38' numOctaves='4' stitchTiles='stitch'/></filter><rect width='300' height='300' filter='url(%23n)' opacity='1'/></svg>")`;
