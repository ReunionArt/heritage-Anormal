interface ScrollOverloadGlitchProps {
  overload: number;
}

/**
 * Pulsation de « Surcharge / Glitch » liée à la vitesse de scroll :
 * - Scroll lent : totalement invisible (calme et contemplatif)
 * - Scroll rapide : micro-décalages horizontaux RGB et bref scintillement de pixels en bordure
 */
export function ScrollOverloadGlitch({ overload }: ScrollOverloadGlitchProps) {
  if (overload <= 0.05) {
    return null;
  }

  const opacity = Math.min(0.85, overload * 0.9);
  const shift = Math.round(overload * 10);

  return (
    <div
      className="fixed inset-0 z-30 pointer-events-none overflow-hidden select-none"
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Micro-tranches horizontales RGB réagissant à la vitesse */}
      <div
        className="absolute top-[18%] inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyberCyan/65 to-transparent"
        style={{ transform: `translate3d(${shift}px, 0, 0)` }}
      />
      <div
        className="absolute top-[18.4%] inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-dangerRed/45 to-transparent"
        style={{ transform: `translate3d(${-shift}px, 0, 0)` }}
      />

      <div
        className="absolute top-[64%] inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-glitchPurple/60 to-transparent"
        style={{ transform: `translate3d(${-shift * 1.2}px, 0, 0)` }}
      />
      <div
        className="absolute top-[82%] inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyberCyan/45 to-transparent"
        style={{ transform: `translate3d(${shift * 0.8}px, 0, 0)` }}
      />

      {/* Scintillement bref de micro-pixels sur les bords de l'écran */}
      <div
        className="absolute top-[24%] left-[4%] w-2.5 h-1 bg-cyberCyan/80"
        style={{ transform: `translate3d(${shift}px, 0, 0)` }}
      />
      <div
        className="absolute top-[41%] right-[6%] w-3 h-1 bg-glitchPurple/80"
        style={{ transform: `translate3d(${-shift}px, 0, 0)` }}
      />
      <div
        className="absolute top-[57%] left-[8%] w-1.5 h-1.5 bg-dangerRed/75"
        style={{ transform: `translate3d(${shift * 0.7}px, 0, 0)` }}
      />
      <div
        className="absolute top-[73%] right-[9%] w-2 h-1 bg-cyberCyan/75"
        style={{ transform: `translate3d(${-shift * 0.9}px, 0, 0)` }}
      />

      {/* Halo chromatique ultra-léger sur les arêtes gauche/droite */}
      <div className="absolute inset-y-0 left-0 w-[2px] bg-cyberCyan/45" />
      <div className="absolute inset-y-0 right-0 w-[2px] bg-glitchPurple/45" />
    </div>
  );
}
