import { ARCADIA_SECTIONS, SectionStatusMeta } from '../hooks/useArcadiaScroll';

interface MatrixScrollGaugeProps {
  progress: number;
  activeSection: SectionStatusMeta;
  overload: number;
  statusGlitching: boolean;
}

/**
 * Barre de progression « Charge CPU / Intégrité de la Matrice » :
 * - Rail lumineux continu sous la barre de navigation (0% -> 100%)
 * - Jauge verticale latérale discrète sur grand écran (xl+) avec statut dynamique par section
 * - Bandeau compact sur mobile/tablette respectant la sobriété visuelle
 */
export function MatrixScrollGauge({
  progress,
  activeSection,
  overload,
  statusGlitching,
}: MatrixScrollGaugeProps) {
  const integrity = Math.max(0, 100 - Math.round(progress * 0.66));
  const isGlitchActive = statusGlitching || overload > 0.35;

  return (
    <>
      {/* Rail horizontal ultra-fin sous la navbar */}
      <div
        className="fixed top-16 md:top-20 inset-x-0 z-40 pointer-events-none"
        aria-hidden="true"
      >
        <div className="h-[3px] w-full bg-slate-900/90 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r from-forgeAmber via-cyberCyan to-glitchPurple transition-[width] duration-75 ${
              isGlitchActive ? 'matrix-rail-glitch' : ''
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Mini bandeau de statut compact sur mobile / écrans < xl */}
        <div className="xl:hidden bg-void/80 backdrop-blur-sm border-b border-slate-800/70 px-4 py-1 flex items-center justify-between gap-2 text-[10px] font-mono tabular-nums">
          <span
            className={`truncate font-semibold tracking-wider ${activeSection.accentClass} ${
              statusGlitching ? 'status-chromatic-glitch' : ''
            }`}
          >
            {activeSection.status}
          </span>
          <div className="flex items-center gap-3 text-slate-400 shrink-0">
            <span>
              CPU <strong className="text-white">{progress}%</strong>
            </span>
            <span className="hidden sm:inline">
              INTÉGRITÉ <strong className="text-cyberCyan">{integrity}%</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Jauge latérale système (Desktop xl+) */}
      <aside
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
        aria-label="Jauge système Charge CPU et Intégrité de la Matrice"
      >
        <div
          className={`w-44 rounded-xl bg-void/85 backdrop-blur-md border px-3 py-2.5 shadow-2xl transition-colors duration-200 ${
            isGlitchActive ? 'border-cyberCyan/70 shadow-cyan-glow' : 'border-slate-800/90'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-1 tabular-nums">
            <span>CHARGE CPU</span>
            <span className="text-white font-bold">{progress}%</span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden mb-2">
            <div
              className="h-full bg-gradient-to-r from-forgeGold via-cyberCyan to-glitchPurple transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 mb-2 tabular-nums">
            <span>INTÉGRITÉ</span>
            <span className={integrity < 50 ? 'text-dangerRed font-semibold' : 'text-cyberCyan font-semibold'}>
              {integrity}%
            </span>
          </div>

          <div className="pt-2 border-t border-slate-800/80">
            <span
              className={`block font-mono text-[10px] font-bold tracking-wider truncate ${activeSection.accentClass} ${
                statusGlitching ? 'status-chromatic-glitch' : ''
              }`}
              title={activeSection.status}
            >
              {activeSection.status}
            </span>
          </div>
        </div>

        {/* Repères verticaux cliquables des sections */}
        <nav
          className="flex flex-col items-end gap-1.5 pr-1"
          aria-label="Navigation rapide par section"
        >
          {ARCADIA_SECTIONS.map((sec) => {
            const isCurrent = sec.id === activeSection.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="group flex items-center gap-2 py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyberCyan rounded"
                aria-current={isCurrent ? 'location' : undefined}
              >
                <span
                  className={`font-mono text-[10px] transition-opacity ${
                    isCurrent
                      ? `${sec.accentClass} opacity-100 font-semibold`
                      : 'text-slate-500 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {sec.label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isCurrent
                      ? `w-5 h-1.5 ${sec.dotClass}`
                      : 'w-2 h-1.5 bg-slate-700 group-hover:bg-slate-400'
                  }`}
                />
              </a>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
