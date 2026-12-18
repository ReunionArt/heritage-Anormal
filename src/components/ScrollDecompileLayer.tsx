interface ScrollDecompileLayerProps {
  variant: 'hero' | 'books' | 'codex' | 'audio' | 'multiverse' | 'author';
  tagLeft?: string;
  tagRight?: string;
}

/**
 * Couche de décor sensible au scroll (--decompile : 0 -> 1).
 * 0 = atmosphère organique / médiévale (braise, pierre, parchemin, flamme).
 * 1 = vision d'Arthur en wireframe / code source (courbes de Bézier, maillage vectoriel, balises techniques).
 */
export function ScrollDecompileLayer({
  variant,
  tagLeft = 'ARC.MESH // 0x4A',
  tagRight = 'BEZIER_SURFACE_OK',
}: ScrollDecompileLayerProps) {
  const isWarmLeft = variant === 'books' || variant === 'author' || variant === 'hero';

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
      {/* COUCHE A : Décor organique / médiéval (pierre, parchemin, lueur de flamme) */}
      <div className="decompile-organic absolute inset-0 transition-opacity duration-150">
        {/* Halo chaleureux façon lampe à huile / forge / parchemin */}
        <div
          className={`absolute w-[420px] h-[420px] rounded-full blur-[120px] ${
            isWarmLeft ? '-top-24 -left-24 bg-forgeAmber/12' : '-bottom-24 -right-24 bg-forgeAmber/10'
          }`}
        />
        <div
          className={`absolute w-[320px] h-[320px] rounded-full blur-[110px] ${
            isWarmLeft ? 'bottom-8 right-12 bg-amber-900/15' : 'top-10 left-10 bg-stone-700/15'
          }`}
        />

        {/* Motifs organiques / gravure pierre & parchemin */}
        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          preserveAspectRatio="none"
          viewBox="0 0 1200 600"
          fill="none"
        >
          {/* Courbes organiques façon veines de pierre / parchemin vieilli */}
          <path
            d="M-20 120 Q 260 60, 520 140 T 1220 95"
            stroke="rgba(217, 119, 6, 0.24)"
            strokeWidth="1.2"
          />
          <path
            d="M-20 490 Q 340 420, 680 510 T 1220 455"
            stroke="rgba(245, 158, 11, 0.16)"
            strokeWidth="1"
          />
          {/* Arche / sceau médiéval discret sur le côté */}
          <circle cx="96" cy="110" r="54" stroke="rgba(217, 119, 6, 0.22)" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="1104" cy="480" r="68" stroke="rgba(245, 158, 11, 0.18)" strokeWidth="1" />
          {/* Étincelles de forge / flamme organique */}
          <circle cx="150" cy="460" r="2" fill="rgba(245, 158, 11, 0.45)" />
          <circle cx="195" cy="420" r="1.5" fill="rgba(217, 119, 6, 0.35)" />
          <circle cx="1040" cy="135" r="2" fill="rgba(245, 158, 11, 0.4)" />
          <circle cx="990" cy="175" r="1.5" fill="rgba(217, 119, 6, 0.3)" />
        </svg>
      </div>

      {/* COUCHE B : Décompilation wireframe / code source (vision d'Arthur) */}
      <div className="decompile-wireframe absolute inset-0 transition-opacity duration-150">
        {/* Lueur froide de la Matrice */}
        <div
          className={`absolute w-[380px] h-[380px] rounded-full blur-[125px] ${
            isWarmLeft ? '-top-20 -right-20 bg-cyberCyan/10' : '-top-20 -left-20 bg-glitchPurple/12'
          }`}
        />

        {/* Maillage vectoriel, courbes de Bézier avec poignées de contrôle & repères de visée */}
        <svg
          className="absolute inset-0 w-full h-full opacity-55"
          preserveAspectRatio="none"
          viewBox="0 0 1200 600"
          fill="none"
        >
          {/* Courbe de Bézier cubique supérieure + tangentes et points d'ancrage */}
          <path
            d="M 40 95 C 280 20, 460 185, 760 85 S 1060 140, 1165 65"
            stroke="rgba(0, 240, 255, 0.28)"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          <line x1="40" y1="95" x2="280" y2="20" stroke="rgba(139, 92, 246, 0.35)" strokeWidth="0.9" />
          <line x1="760" y1="85" x2="460" y2="185" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="0.9" />
          <rect x="36" y="91" width="8" height="8" stroke="#00f0ff" strokeWidth="1" fill="#07080c" />
          <circle cx="280" cy="20" r="3" fill="#8b5cf6" />
          <rect x="756" y="81" width="8" height="8" stroke="#00f0ff" strokeWidth="1" fill="#07080c" />
          <circle cx="460" cy="185" r="3" fill="#8b5cf6" />

          {/* Courbe de Bézier inférieure */}
          <path
            d="M 50 520 C 310 440, 620 570, 920 480 S 1110 525, 1165 460"
            stroke="rgba(139, 92, 246, 0.25)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Géométrie wireframe isométrique (Cube / Octaèdre de la simulation) */}
          <g opacity="0.4" stroke="#00f0ff" strokeWidth="0.9">
            <polygon points="88,430 128,452 128,498 88,520 48,498 48,452" />
            <line x1="88" y1="475" x2="88" y2="520" />
            <polyline points="128,452 88,475 48,452" />
          </g>

          <g opacity="0.35" stroke="#8b5cf6" strokeWidth="0.9">
            <polygon points="1115,92 1152,132 1115,172 1078,132" />
            <line x1="1115" y1="92" x2="1115" y2="172" />
            <line x1="1078" y1="132" x2="1152" y2="132" />
          </g>

          {/* Réticules techniques dans les angles */}
          <path d="M 24 44 L 24 24 L 44 24" stroke="rgba(0, 240, 255, 0.45)" strokeWidth="1.2" />
          <path d="M 1176 44 L 1176 24 L 1156 24" stroke="rgba(0, 240, 255, 0.45)" strokeWidth="1.2" />
          <path d="M 24 556 L 24 576 L 44 576" stroke="rgba(139, 92, 246, 0.45)" strokeWidth="1.2" />
          <path d="M 1176 556 L 1176 576 L 1156 576" stroke="rgba(139, 92, 246, 0.45)" strokeWidth="1.2" />
        </svg>

        {/* Balises techniques discrètes dans les marges */}
        <span className="hidden lg:block absolute top-6 left-6 font-mono text-[10px] tracking-widest text-cyberCyan/45 uppercase">
          [{tagLeft}]
        </span>
        <span className="hidden lg:block absolute bottom-6 right-6 font-mono text-[10px] tracking-widest text-glitchPurple/50 uppercase">
          &lt;{tagRight}&gt;
        </span>
      </div>
    </div>
  );
}
