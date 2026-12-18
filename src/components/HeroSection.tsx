import { Bell, BookOpen, Cpu, Eye, Trophy } from 'lucide-react';
import { ExcerptKey } from '../data/universeData';
import { InkCodeReveal } from './InkCodeReveal';
import { ScrollDecompileLayer } from './ScrollDecompileLayer';

interface HeroSectionProps {
  matrixMode: boolean;
  onToggleMatrixMode: () => void;
  onOpenExcerpt: (key: ExcerptKey) => void;
  onOpenVip: () => void;
}

export function HeroSection({
  matrixMode,
  onToggleMatrixMode,
  onOpenExcerpt,
  onOpenVip,
}: HeroSectionProps) {
  return (
    <section
      id="accueil"
      data-decompile-section
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden scanlines"
    >
      <ScrollDecompileLayer variant="hero" tagLeft="ARC.SURFACE // AETHEL" tagRight="MESH_DECOMPILE:01" />
      {/* Halos d'ambiance arrière-plan */}
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-glitchPurple/15 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-cyberCyan/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Colonne Gauche : Titre & Accroche */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Badge Distinction & Genre */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-3.5 py-1.5 rounded-full bg-slateCard/90 border border-forgeAmber/40 text-forgeGold text-xs font-mono mb-6 shadow-amber-glow">
              <Trophy className="w-3.5 h-3.5 text-forgeGold shrink-0" aria-hidden="true" />
              <span>Grand Prix Geekali de l'Imaginaire 2025</span>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <span className="text-cyberCyan">Science-Fantasy / Grimdark / LitRPG</span>
            </div>

            {/* Titre Principal avec Glitch */}
            <h1 className="font-epic font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-white leading-[1.08] mb-6">
              <span className="glitch-text" data-text="L'HÉRITAGE">
                L'HÉRITAGE
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyberCyan via-white to-glitchPurple">
                ANORMAL
              </span>
            </h1>

            {/* Sous-titre accroche */}
            <p className="text-lg sm:text-xl md:text-2xl text-slate-300 font-light leading-relaxed mb-4 max-w-2xl mx-auto lg:mx-0">
              <InkCodeReveal
                text="« Et si la magie n'était qu'un bug, et la nature une prison virtuelle à l'agonie ? »"
                immediate
                durationMs={900}
              />
            </p>

            {/* Annotation cachée qui apparaît en Mode Code Source */}
            <div className="hidden matrix-annotation font-mono text-xs text-cyberCyan bg-cyberCyan/10 border border-cyberCyan/30 rounded-lg p-3 mb-6 text-left">
              <span className="text-glitchPurple font-bold">[KERNEL_OVERRIDE]</span> Simulation Arcadia v4.09 corrompue.
              Entités détectées : AYDEN_01 (Force Cinétique), ARTHUR_02 (Anomalie Cognitive Omega). Protocole de purge
              actif.
            </div>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Suivez <strong className="text-slate-200">Ayden</strong> et{' '}
              <strong className="text-slate-200">Arthur</strong>, deux frères arrachés à la boue d'Aethel et projetés au
              cœur d'Arcadia. Sans dieux ni sorts féeriques, il ne leur reste que l'acier, la thermodynamique et le
              piratage pour survivre.
            </p>

            {/* Boutons d'Action (CTA) */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => onOpenExcerpt('tome1')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-cyberCyan text-void font-bold text-sm tracking-wide hover:bg-cyan-300 transition shadow-cyan-glow flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Lire le Prologue (Extrait)</span>
              </button>
              <a
                href="#codex"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slateCard border border-slate-700 hover:border-glitchPurple text-white font-semibold text-sm transition flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Cpu className="w-4 h-4 text-glitchPurple shrink-0" aria-hidden="true" />
                <span>Explorer le Codex</span>
              </a>
              <button
                type="button"
                onClick={onOpenVip}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-forgeAmber/15 border border-forgeAmber/50 hover:bg-forgeAmber/25 text-forgeGold font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Rejoindre la Liste VIP</span>
              </button>
            </div>
          </div>

          {/* Colonne Droite : Widget HUD Serveur d'Arcadia */}
          <div className="lg:col-span-5">
            <div className="matrix-border rounded-2xl bg-slateDark/90 border border-slate-800 p-5 sm:p-6 shadow-2xl backdrop-blur-sm relative overflow-hidden">
              {/* Barre supérieure HUD */}
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs text-slate-300 uppercase tracking-wider truncate">
                    Moniteur Réalité // Arcadia
                  </span>
                </div>
                <span
                  className={`font-mono text-[11px] px-2.5 py-0.5 rounded border whitespace-nowrap shrink-0 ${
                    matrixMode
                      ? 'bg-cyberCyan/20 text-cyberCyan border-cyberCyan/50'
                      : 'bg-forgeAmber/20 text-forgeGold border-forgeAmber/40'
                  }`}
                >
                  {matrixMode ? 'PERCEPTION : CODE SOURCE' : 'PERCEPTION : ILLUSION'}
                </span>
              </div>

              {/* Bascule Interactive Mode Illusion vs Mode Code Source */}
              <div className="bg-void/80 p-3 rounded-xl border border-slate-800 mb-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white">Filtre de Perception</p>
                    <p className="text-[11px] text-slate-400">Activez le regard d'Arthur pour révéler le code</p>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleMatrixMode}
                    aria-pressed={matrixMode}
                    className={`px-3.5 py-2 rounded-lg font-mono text-xs font-bold border transition cursor-pointer flex items-center gap-2 shrink-0 whitespace-nowrap ${
                      matrixMode
                        ? 'bg-cyberCyan text-void border-cyberCyan shadow-cyan-glow'
                        : 'bg-slateCard border-cyberCyan/50 text-cyberCyan hover:bg-cyberCyan hover:text-void'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{matrixMode ? 'Mode Illusion' : 'Mode Code Source'}</span>
                  </button>
                </div>
              </div>

              {/* Données télémétriques de l'univers */}
              <div className="space-y-3.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slateCard/70 border border-slate-800/80">
                  <div className="flex justify-between text-slate-400 mb-1 tabular-nums">
                    <span>INTÉGRITÉ DU SERVEUR NEXUS</span>
                    <span className="text-dangerRed font-bold">34.2% [CRITIQUE]</span>
                  </div>
                  <div className="w-full h-2 bg-void rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-dangerRed via-forgeAmber to-cyberCyan w-[34%]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slateCard/70 border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 block">LOI DOMINANTE</span>
                    <span
                      className={`font-semibold mt-0.5 block ${
                        matrixMode ? 'text-cyberCyan' : 'text-forgeGold'
                      }`}
                    >
                      {matrixMode ? 'Algorithmes & Thermodynamique' : 'Arcanes & Mana'}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slateCard/70 border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 block">MENACE ACTIVE</span>
                    <span className="text-glitchPurple font-semibold mt-0.5 block">
                      {matrixMode ? 'Protocole Antivirus v9' : 'Inquisition / Vaelen'}
                    </span>
                  </div>
                </div>

                {/* Flux console en direct */}
                <div className="p-3 rounded-xl bg-void border border-slate-800/90 text-[11px] text-slate-400 space-y-1">
                  <div className="text-cyberCyan">&gt; Artefact détecté : Cube_Noir_Aethel.bin</div>
                  <div>&gt; Anomalie #01 : Ayden [Épée : L'Anomalie]</div>
                  <div>&gt; Anomalie #02 : Arthur [Corruption : 41%]</div>
                  <div className="text-amber-400 animate-pulse">&gt; En attente d'accès lecteur..._</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
