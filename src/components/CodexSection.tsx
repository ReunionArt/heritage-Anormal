import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Box,
  Castle,
  ChevronRight,
  Code2,
  Cpu,
  Dna,
  Eye,
  Hammer,
  Home,
  MapPin,
  Maximize2,
  Minimize2,
  Mountain,
  Server,
  Shield,
  Swords,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CHARACTERS_DATA,
  CharacterItem,
  LOCATIONS_DATA,
  LocationItem,
  SYSTEM_LAWS,
} from '../data/universeData';
import { publicAsset } from '../utils/assetUrl';
import { InkCodeReveal } from './InkCodeReveal';
import { ScrollDecompileLayer } from './ScrollDecompileLayer';

type CodexTab = 'personnages' | 'lieux' | 'systeme';

const ANATOMY_IMAGE_URL = publicAsset('assets/aistudio/Anatomie_d_une_simulation_corrompue_ca669940.png');

function CharacterIcon({ iconKey }: { iconKey: CharacterItem['iconKey'] }) {
  switch (iconKey) {
    case 'shield':
      return <Shield className="w-5 h-5" aria-hidden="true" />;
    case 'microchip':
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
    case 'eye':
      return <Eye className="w-5 h-5" aria-hidden="true" />;
    case 'swords':
      return <Swords className="w-5 h-5" aria-hidden="true" />;
    case 'hammer':
      return <Hammer className="w-5 h-5" aria-hidden="true" />;
  }
}

function LocationIcon({ iconKey }: { iconKey: LocationItem['iconKey'] }) {
  switch (iconKey) {
    case 'house':
      return <Home className="w-5 h-5" aria-hidden="true" />;
    case 'cube':
      return <Box className="w-5 h-5" aria-hidden="true" />;
    case 'castle':
      return <Castle className="w-5 h-5" aria-hidden="true" />;
    case 'mountain':
      return <Mountain className="w-5 h-5" aria-hidden="true" />;
    case 'server':
      return <Server className="w-5 h-5" aria-hidden="true" />;
  }
}

export function CodexSection() {
  const [activeTab, setActiveTab] = useState<CodexTab>('personnages');
  const [selectedCharId, setSelectedCharId] = useState<string>(CHARACTERS_DATA[0].id);
  const [showSpoiler, setShowSpoiler] = useState(false);
  const [anatomyFullscreen, setAnatomyFullscreen] = useState(false);
  const [anatomyZoom, setAnatomyZoom] = useState(1);
  const [anatomyImageFailed, setAnatomyImageFailed] = useState(false);

  const selectedChar = CHARACTERS_DATA.find((c) => c.id === selectedCharId) ?? CHARACTERS_DATA[0];

  const handleSelectCharacter = (id: string) => {
    setSelectedCharId(id);
    setShowSpoiler(false);
  };

  const handleAdjustAnatomyZoom = (delta: number) => {
    setAnatomyZoom((prev) => {
      const next = Math.round((prev + delta) * 100) / 100;
      return Math.max(1, Math.min(2.25, next));
    });
  };

  const handleCloseAnatomyFullscreen = () => {
    setAnatomyFullscreen(false);
    setAnatomyZoom(1);
  };

  useEffect(() => {
    if (!anatomyFullscreen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAnatomyFullscreen(false);
        setAnatomyZoom(1);
      } else if (e.key === '+' || e.key === '=') {
        handleAdjustAnatomyZoom(0.25);
      } else if (e.key === '-') {
        handleAdjustAnatomyZoom(-0.25);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [anatomyFullscreen]);

  return (
    <section id="codex" data-decompile-section className="py-20 relative scroll-mt-16 overflow-hidden">
      <ScrollDecompileLayer variant="codex" tagLeft="CODEX.DB // ANATOMY" tagRight="BEZIER_ENTITY_SCAN" />
      <div id="univers" className="sr-only" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* En-tête Codex */}
        <div className="text-center max-w-3xl mx-auto mb-12 scroll-overload-reactive">
          <span className="font-mono text-xs text-glitchPurple uppercase tracking-widest block mb-2">
            // BASE DE DONNÉES ARCADIA
          </span>
          <h2 className="font-epic text-3xl sm:text-4xl font-bold text-white">
            Le Codex de{' '}
            <span className="text-cyberCyan">
              <InkCodeReveal text="l'Anomalie" />
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Explorez les dossiers des protagonistes, l'anatomie du bestiaire et des anomalies, les lieux clés de la
            simulation et les lois physiques qui régissent la magie piratée.
          </p>

          {/* Onglets internes du Codex */}
          <div
            className="inline-flex p-1.5 rounded-xl bg-slateCard border border-slate-800 mt-8 gap-1 flex-wrap justify-center"
            role="tablist"
            aria-label="Catégories du Codex"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'personnages'}
              onClick={() => setActiveTab('personnages')}
              className={`px-4 sm:px-5 py-2.5 rounded-lg font-mono text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'personnages'
                  ? 'bg-cyberCyan text-void'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Personnages (5)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lieux'}
              onClick={() => setActiveTab('lieux')}
              className={`px-4 sm:px-5 py-2.5 rounded-lg font-mono text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'lieux' ? 'bg-cyberCyan text-void' : 'text-slate-300 hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lieux & Artefacts</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'systeme'}
              onClick={() => setActiveTab('systeme')}
              className={`px-4 sm:px-5 py-2.5 rounded-lg font-mono text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'systeme' ? 'bg-cyberCyan text-void' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lois du Code (Système)</span>
            </button>
          </div>
        </div>

        {/* ONGLET 1 : PERSONNAGES */}
        {activeTab === 'personnages' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Liste sélecteur de personnages */}
            <div className="lg:col-span-5 space-y-3">
              {CHARACTERS_DATA.map((char) => {
                const isSelected = char.id === selectedChar.id;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => handleSelectCharacter(char.id)}
                    className={`w-full text-left p-4 rounded-xl border transition flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-slateCard border-cyberCyan shadow-cyan-glow'
                        : 'bg-slateDark/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-lg bg-void border ${char.borderColorClass} flex items-center justify-center shrink-0 ${char.accentTextClass}`}
                      >
                        <CharacterIcon iconKey={char.iconKey} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-epic font-bold text-base text-white truncate">{char.name}</div>
                        <div className="font-mono text-xs text-slate-400 truncate">{char.role}</div>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${isSelected ? 'text-cyberCyan' : 'text-slate-600'}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Dossier détaillé du personnage sélectionné */}
            <div className="lg:col-span-7">
              <div className="matrix-border rounded-2xl bg-slateCard border border-slate-800 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5 mb-5">
                  <div>
                    <span className="font-mono text-xs text-cyberCyan uppercase tracking-widest">
                      DOSSIER ENTITÉ // {selectedChar.age}
                    </span>
                    <h3 className="font-epic text-2xl sm:text-3xl font-bold text-white mt-1">{selectedChar.name}</h3>
                    <p className="font-mono text-xs text-forgeGold mt-1">{selectedChar.role}</p>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-void border border-slate-800 font-mono text-xs text-slate-300 inline-flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5 text-cyberCyan shrink-0" aria-hidden="true" />
                    <span>{selectedChar.weapon}</span>
                  </div>
                </div>

                <blockquote className="p-4 rounded-xl bg-void/90 border-l-2 border-cyberCyan text-sm text-slate-200 italic mb-5">
                  <InkCodeReveal text={selectedChar.quote} retriggerKey={selectedChar.id} durationMs={650} />
                </blockquote>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">{selectedChar.bio}</p>

                {/* Jauges RPG / Système */}
                <div className="space-y-3.5 mb-6 bg-void/50 p-4 rounded-xl border border-slate-800/80">
                  <div className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mb-1">
                    Paramètres & Attributs
                  </div>
                  {selectedChar.stats.map((st) => (
                    <div key={st.label}>
                      <div className="flex justify-between font-mono text-xs mb-1 tabular-nums">
                        <span className="text-slate-300">{st.label}</span>
                        <span className="text-white font-bold">{st.value}/100</span>
                      </div>
                      <div className="w-full h-2 bg-void rounded-full overflow-hidden border border-slate-800">
                        <div
                          className={`h-full ${st.barClass} transition-all duration-500`}
                          style={{ width: `${st.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Zone Spoiler / Analyse Système */}
                <div className="border-t border-slate-800 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowSpoiler((prev) => !prev)}
                    aria-expanded={showSpoiler}
                    className="w-full py-2.5 px-4 rounded-xl bg-glitchPurple/15 hover:bg-glitchPurple/25 border border-glitchPurple/50 text-glitchPurple font-mono text-xs font-bold flex items-center justify-between gap-2 transition cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2 text-left">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Analyse Système (Contient de légers spoilers)</span>
                    </span>
                    <span className="shrink-0">{showSpoiler ? 'Masquer ▲' : 'Révéler ▼'}</span>
                  </button>
                  {showSpoiler && (
                    <div className="mt-3 p-3.5 rounded-xl bg-void border border-glitchPurple/40 font-mono text-xs text-slate-300 leading-relaxed">
                      {selectedChar.spoiler}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ONGLET 2 : LIEUX & ARTEFACTS */}
        {activeTab === 'lieux' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS_DATA.map((loc) => (
              <div
                key={loc.id}
                className={`matrix-border rounded-2xl bg-slateCard border border-slate-800 p-6 transition ${
                  loc.hoverBorderClass
                } ${loc.wide ? 'md:col-span-2' : ''}`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${loc.iconBoxClass}`}
                  >
                    <LocationIcon iconKey={loc.iconKey} />
                  </span>
                  <span className={`font-mono text-[10px] px-2 py-1 rounded ${loc.tagClass}`}>{loc.tag}</span>
                </div>
                <h3 className="font-epic text-lg font-bold text-white mb-2">{loc.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-3">{loc.description}</p>
                <div className="hidden matrix-annotation font-mono text-[11px] text-cyberCyan bg-void p-2 rounded border border-cyberCyan/30">
                  {loc.matrixLog}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ONGLET 3 : LOIS DU CODE (SYSTÈME) */}
        {activeTab === 'systeme' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SYSTEM_LAWS.map((law) => (
              <div key={law.id} className="matrix-border rounded-2xl bg-slateCard border border-slate-800 p-6">
                <div className={`font-mono text-xs mb-2 ${law.codeClass}`}>{law.code}</div>
                <h3 className="font-epic text-xl font-bold text-white mb-3">{law.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{law.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Planche d'Archive : Anatomie d'une Simulation Corrompue */}
        <div className="mt-14 pt-12 border-t border-slate-800/80">
          <article className="matrix-border rounded-2xl bg-slateCard border border-slate-800 overflow-hidden shadow-2xl">
            <div className="px-5 sm:px-6 py-4 bg-slateDark/90 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-400">
                  <span className="text-cyberCyan font-semibold">Planche d'Archive</span>
                  <span aria-hidden="true">·</span>
                  <span>Personnages, Bestiaire &amp; Anomalies</span>
                  <span aria-hidden="true">·</span>
                  <span>Arcadia</span>
                </div>
                <h3 className="font-epic text-xl sm:text-2xl font-bold text-white mt-1">
                  Anatomie d'une Simulation Corrompue
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setAnatomyFullscreen(true)}
                className="px-3.5 py-2 rounded-lg bg-void hover:bg-slate-800 border border-slate-700 hover:border-cyberCyan/60 text-slate-200 hover:text-cyberCyan font-mono text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Agrandir &amp; Zoomer</span>
              </button>
            </div>

            {/* Planche infographique haute définition */}
            <div className="p-3 sm:p-5 bg-void">
              {!anatomyImageFailed ? (
                <button
                  type="button"
                  onClick={() => setAnatomyFullscreen(true)}
                  className="block w-full rounded-xl overflow-hidden border border-slate-800 hover:border-cyberCyan/50 transition cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyberCyan group"
                  title="Cliquer pour examiner la planche en plein écran avec zoom"
                >
                  <img
                    src={ANATOMY_IMAGE_URL}
                    alt="Arcadia : Anatomie d'une simulation corrompue — Bestiaire biologique et hybride, anomalies et programmes système, et acteurs du Nexus"
                    referrerPolicy="no-referrer"
                    onError={() => setAnatomyImageFailed(true)}
                    className="w-full h-auto block group-hover:scale-[1.008] transition-transform duration-300"
                  />
                </button>
              ) : (
                <div className="aspect-video rounded-xl border border-slate-800 bg-slateDark flex flex-col items-center justify-center p-8 text-center">
                  <Dna className="w-10 h-10 text-cyberCyan mb-3" aria-hidden="true" />
                  <p className="font-epic text-lg font-bold text-white">Anatomie d'une Simulation Corrompue</p>
                  <p className="text-xs text-slate-400 mt-2 max-w-sm">
                    Impossible de charger la planche anatomique pour le moment.
                  </p>
                </div>
              )}
            </div>

            {/* Synthèse des trois axes de la planche */}
            <div className="px-5 sm:px-6 py-5 bg-slateDark/90 border-t border-slate-800 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="font-mono text-xs text-forgeGold font-semibold mb-1.5">
                    Bestiaire Biologique &amp; Hybride
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    De la faune résonante (<span className="text-slate-200">Cervus Cristalis</span>) aux prédateurs
                    blindés (<span className="text-slate-200">Loup-Écorce</span>,{' '}
                    <span className="text-slate-200">Scorie-Griffe</span>, Wyvernes et Vases Grises), la biologie
                    d'Arcadia fusionne chair, minéral et mana.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs text-dangerRed font-semibold mb-1.5">
                    Anomalies &amp; Programmes Système
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Erreurs de rendu (<span className="text-slate-200">Loups-glitch</span>), nécrose entropique (
                    <span className="text-slate-200">Rats-Spectraux</span>),{' '}
                    <span className="text-slate-200">Gardiens du Froid</span> et{' '}
                    <span className="text-slate-200">Harpies Corrompues</span> purgent la matrice.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs text-cyberCyan font-semibold mb-1.5">Les Acteurs du Nexus</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    La dualité entre <span className="text-slate-200">Arthur</span> (Anomalie Omega) et{' '}
                    <span className="text-slate-200">Ayden</span>, face aux forces du Nexus :{' '}
                    <span className="text-slate-200">Maître Vaelen</span>,{' '}
                    <span className="text-slate-200">Lysandra</span> et <span className="text-slate-200">Sarah</span>.
                  </p>
                </div>
              </div>

              <div className="hidden matrix-annotation font-mono text-[11px] text-cyberCyan bg-void/90 border border-cyberCyan/30 rounded p-2.5">
                [TAXONOMIE_ARCADIA] Classification : 3 couches (Faune_Hybride / Antivirus_Bugs / Acteurs_Nexus) •
                Cliquez sur la planche pour inspecter chaque spécimen
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Lightbox Plein Écran avec Zoom pour examiner la planche anatomique */}
      {anatomyFullscreen && (
        <div
          className="fixed inset-0 z-50 bg-void/95 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Planche plein écran — Arcadia : Anatomie d'une Simulation Corrompue"
        >
          <div className="px-4 sm:px-6 py-3 bg-slateDark/95 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <p className="font-epic font-bold text-sm sm:text-base text-white truncate">
                Arcadia : Anatomie d'une Simulation Corrompue
              </p>
              <p className="font-mono text-xs text-cyberCyan">
                Bestiaire, Anomalies &amp; Acteurs du Nexus
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="inline-flex items-center gap-1 bg-void border border-slate-800 rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => handleAdjustAnatomyZoom(-0.25)}
                  disabled={anatomyZoom <= 1}
                  aria-label="Dézoomer la planche"
                  className="p-1.5 rounded text-slate-300 hover:text-cyberCyan disabled:text-slate-600 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomOut className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-xs text-slate-300 w-11 text-center tabular-nums">
                  {Math.round(anatomyZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => handleAdjustAnatomyZoom(0.25)}
                  disabled={anatomyZoom >= 2.25}
                  aria-label="Zoomer la planche"
                  className="p-1.5 rounded text-slate-300 hover:text-cyberCyan disabled:text-slate-600 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleCloseAnatomyFullscreen}
                aria-label="Fermer la planche anatomique"
                className="px-3 py-2 rounded-lg bg-slateCard hover:bg-slate-800 border border-slate-700 hover:border-cyberCyan text-white font-mono text-xs transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Minimize2 className="w-3.5 h-3.5 hidden sm:block" aria-hidden="true" />
                <X className="w-4 h-4 sm:hidden" aria-hidden="true" />
                <span>Fermer</span>
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto p-4 sm:p-6 flex items-start justify-center"
            onClick={handleCloseAnatomyFullscreen}
          >
            <div
              className="transition-all duration-150 my-auto"
              style={{ width: `${anatomyZoom * 100}%`, maxWidth: `${anatomyZoom * 1360}px` }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={ANATOMY_IMAGE_URL}
                alt="Arcadia : Anatomie d'une simulation corrompue — Planche complète"
                referrerPolicy="no-referrer"
                className="w-full h-auto rounded-xl border border-slate-700 shadow-2xl block"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
