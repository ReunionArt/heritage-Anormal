import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  Film,
  Gamepad2,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { publicAsset } from '../utils/assetUrl';
import { InkCodeReveal } from './InkCodeReveal';
import { ScrollDecompileLayer } from './ScrollDecompileLayer';

type MultiverseFilter = 'all' | 'bd' | 'mmorpg';

const MMO_CONCEPT_IMAGE = publicAsset('assets/aistudio/L_heritage_anormal_style_mmo_5e7d8c06.png');
const MMO_CONCEPT_VIDEO = publicAsset('assets/aistudio/Animate_the_scene_as_an_actual_db3befef.mp4');

const MULTIVERSE_FILTERS: { id: MultiverseFilter; label: string }[] = [
  { id: 'all', label: 'Tous les formats (2)' },
  { id: 'bd', label: 'Bande Dessinée' },
  { id: 'mmorpg', label: 'Jeu Vidéo MMORPG' },
];

interface ComicPage {
  pageNumber: number;
  imageSrc: string;
  label: string;
  title: string;
  caption: string;
}

const PROLOGUE_BD_PAGES: ComicPage[] = [
  {
    pageNumber: 1,
    imageSrc: publicAsset('assets/bd-prologue/page-1.jpg'),
    label: 'Couverture',
    title: 'La Fissure dans le Réel',
    caption:
      "Et si le seul héritage de votre père était le code source pour détruire la réalité ? Une bande dessinée originale de Quinn G.",
  },
  {
    pageNumber: 2,
    imageSrc: publicAsset('assets/bd-prologue/page-2.jpg'),
    label: 'Planche 1',
    title: "Aethel & L'Oiseau de Laiton",
    caption:
      "À Aethel, village de boue et de chaume, Arthur ajuste son automate de laiton sous sa lampe à huile lorsqu'Ayden surgit de l'orage, hache au poing.",
  },
  {
    pageNumber: 3,
    imageSrc: publicAsset('assets/bd-prologue/page-3.jpg'),
    label: 'Planche 2',
    title: "L'Héritage du Père",
    caption:
      "Ayden extrait du coffre le Cube noir légué par leur père. Malgré les avertissements d'Arthur sur ce condensateur instable, il refuse de rester enchaîné à Aethel.",
  },
  {
    pageNumber: 4,
    imageSrc: publicAsset('assets/bd-prologue/page-4.jpg'),
    label: 'Planche 3',
    title: "L'Étincelle",
    caption:
      "L'oiseau mécanique se déclenche brusquement et plonge son bec dans le Cube, libérant une décharge électrique aveuglante au cœur de la grange.",
  },
  {
    pageNumber: 5,
    imageSrc: publicAsset('assets/bd-prologue/page-5.jpg'),
    label: 'Planche 4',
    title: 'La Fissure & Le Départ',
    caption:
      "La réalité se déchire comme une toile tendue trop fort. Le Système s'initialise tandis que les deux frères sont aspirés vers Arcadia.",
  },
  {
    pageNumber: 6,
    imageSrc: publicAsset('assets/bd-prologue/page-6.jpg'),
    label: '4e de couverture',
    title: 'Synopsis & Crédits',
    caption:
      "Deux frères liés par le sang, projetés dans un monde où la magie n'est qu'un bug et où leur légende reste à coder.",
  },
];

// Regroupement authentique pour le mode double-page :
// Couverture seule [0], Planches 1-2 [1, 2], Planches 3-4 [3, 4], 4e de couverture seule [5]
const DOUBLE_SPREADS: number[][] = [[0], [1, 2], [3, 4], [5]];

function findSpreadIndexForPage(pageIndex: number): number {
  const idx = DOUBLE_SPREADS.findIndex((spread) => spread.includes(pageIndex));
  return idx >= 0 ? idx : 0;
}

export function MultiverseSection() {
  const [activeFormat, setActiveFormat] = useState<MultiverseFilter>('all');
  const [currentPage, setCurrentPage] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'double'>('single');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mmoViewMode, setMmoViewMode] = useState<'video' | 'image'>('video');
  const [isMmoPlaying, setIsMmoPlaying] = useState(true);
  const [isMmoMuted, setIsMmoMuted] = useState(true);
  const [mmoFullscreen, setMmoFullscreen] = useState(false);
  const [mmoImageFailed, setMmoImageFailed] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);
  const mmoVideoRef = useRef<HTMLVideoElement | null>(null);

  const totalPages = PROLOGUE_BD_PAGES.length;
  const activeSpreadIndex = findSpreadIndexForPage(currentPage);
  const visiblePageIndices = viewMode === 'double' ? DOUBLE_SPREADS[activeSpreadIndex] : [currentPage];

  const canGoPrev = viewMode === 'double' ? activeSpreadIndex > 0 : currentPage > 0;
  const canGoNext =
    viewMode === 'double' ? activeSpreadIndex < DOUBLE_SPREADS.length - 1 : currentPage < totalPages - 1;

  const handlePrev = useCallback(() => {
    setZoomLevel(1);
    if (viewMode === 'double') {
      setCurrentPage((prev) => {
        const sIdx = findSpreadIndexForPage(prev);
        if (sIdx <= 0) return prev;
        return DOUBLE_SPREADS[sIdx - 1][0];
      });
    } else {
      setCurrentPage((prev) => Math.max(0, prev - 1));
    }
  }, [viewMode]);

  const handleNext = useCallback(() => {
    setZoomLevel(1);
    if (viewMode === 'double') {
      setCurrentPage((prev) => {
        const sIdx = findSpreadIndexForPage(prev);
        if (sIdx >= DOUBLE_SPREADS.length - 1) return prev;
        return DOUBLE_SPREADS[sIdx + 1][0];
      });
    } else {
      setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1));
    }
  }, [viewMode, totalPages]);

  const handleSelectPage = (index: number) => {
    setZoomLevel(1);
    setCurrentPage(index);
  };

  const handleToggleZoom = (delta: number) => {
    setZoomLevel((prev) => {
      const next = Math.round((prev + delta) * 100) / 100;
      return Math.max(1, Math.min(2, next));
    });
  };

  const handleCloseFullscreen = useCallback(() => {
    setIsFullscreen(false);
    setZoomLevel(1);
  }, []);

  // Navigation clavier en plein écran + verrouillage du scroll
  useEffect(() => {
    if (!isFullscreen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseFullscreen();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === '+' || e.key === '=') {
        handleToggleZoom(0.25);
      } else if (e.key === '-') {
        handleToggleZoom(-0.25);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen, handleCloseFullscreen, handleNext, handlePrev]);

  // Verrouillage du scroll & touche Échap pour la lightbox MMORPG
  useEffect(() => {
    if (!mmoFullscreen) return;

    mmoVideoRef.current?.pause();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMmoFullscreen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mmoFullscreen]);

  const handleToggleMmoPlay = () => {
    const video = mmoVideoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {
        setIsMmoPlaying(false);
      });
    } else {
      video.pause();
    }
  };

  const handleToggleMmoMute = () => {
    const nextMuted = !isMmoMuted;
    setIsMmoMuted(nextMuted);
    if (mmoVideoRef.current) {
      mmoVideoRef.current.muted = nextMuted;
      if (!nextMuted && mmoVideoRef.current.paused) {
        void mmoVideoRef.current.play().catch(() => {});
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || zoomLevel > 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 48) {
      if (diff > 0 && canGoNext) {
        handleNext();
      } else if (diff < 0 && canGoPrev) {
        handlePrev();
      }
    }
  };

  const activePageData = PROLOGUE_BD_PAGES[visiblePageIndices[0]];
  const pageIndicatorText =
    visiblePageIndices.length === 2
      ? `Pages ${visiblePageIndices[0] + 1}–${visiblePageIndices[1] + 1} / ${totalPages}`
      : `Page ${visiblePageIndices[0] + 1} / ${totalPages}`;

  const progressPercent = ((visiblePageIndices[visiblePageIndices.length - 1] + 1) / totalPages) * 100;

  return (
    <section
      id="multivers"
      data-decompile-section
      className="py-20 bg-void border-b border-slate-800/80 relative overflow-hidden"
    >
      <ScrollDecompileLayer variant="multiverse" tagLeft="MULTIVERS // RIFT_04" tagRight="VECTOR_PROJECTION" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* En-tête éditorial de la section Multivers */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl scroll-overload-reactive">
            <p className="font-mono text-xs text-cyberCyan tracking-widest uppercase mb-2">
              Multivers · Formats Graphiques &amp; Adaptations
            </p>
            <h2 className="font-epic text-3xl sm:text-4xl font-bold text-white text-balance">
              Explorer le{' '}
              <span className="text-cyberCyan">
                <InkCodeReveal text="Multivers" />
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
              Au-delà des romans et de la bande originale, l'univers de{' '}
              <span className="text-slate-200 font-medium">L'Héritage Anormal</span> se décline en bande dessinée et en
              vision vidéoludique MMORPG.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 shrink-0"
            role="group"
            aria-label="Filtrer les formats du Multivers"
          >
            {MULTIVERSE_FILTERS.map((filter) => {
              const isActive = activeFormat === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFormat(filter.id)}
                  className={`px-3.5 py-2 rounded-lg font-mono text-xs transition cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'font-bold bg-cyberCyan text-void'
                      : 'font-semibold bg-slateCard text-slate-300 border border-slate-700 hover:border-cyberCyan'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-12">
        {/* Liseuse BD intégrée */}
        {(activeFormat === 'all' || activeFormat === 'bd') && (
        <div className="matrix-border rounded-2xl bg-slateCard border border-slate-800 overflow-hidden shadow-2xl">
          {/* Barre supérieure de l'œuvre & contrôles */}
          <div className="px-5 sm:px-6 py-4 bg-slateDark/90 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-400">
                <span className="text-forgeGold font-semibold">Tome 1 : L'Éveil des Anormaux</span>
                <span aria-hidden="true">·</span>
                <span>Bande Dessinée</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{totalPages} planches</span>
                <span aria-hidden="true">·</span>
                <span>Quinn G.</span>
              </div>
              <h3 className="font-epic text-xl sm:text-2xl font-bold text-white mt-1 truncate">
                Prologue : La Fissure dans le Réel
              </h3>
            </div>

            {/* Contrôles d'affichage (Simple/Double page + Plein écran) */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div
                className="hidden lg:inline-flex items-center p-1 rounded-lg bg-void border border-slate-800"
                role="group"
                aria-label="Mode d'affichage des planches"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('single')}
                  className={`px-3 py-1.5 rounded-md font-mono text-xs transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                    viewMode === 'single'
                      ? 'bg-cyberCyan text-void font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Simple page</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('double')}
                  className={`px-3 py-1.5 rounded-md font-mono text-xs transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                    viewMode === 'double'
                      ? 'bg-cyberCyan text-void font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Double page</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsFullscreen(true)}
                className="px-3.5 py-2 rounded-lg bg-void hover:bg-slate-800 border border-slate-700 hover:border-cyberCyan/60 text-slate-200 hover:text-cyberCyan font-mono text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Mode plein écran</span>
              </button>
            </div>
          </div>

          {/* Barre de progression fine */}
          <div className="h-1 w-full bg-void">
            <div
              className="h-full bg-gradient-to-r from-cyberCyan to-glitchPurple transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Scène principale de lecture des planches */}
          <div
            className="relative bg-void/95 px-4 sm:px-8 py-6 sm:py-8 select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Flèche Précédente (Desktop) */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canGoPrev}
              aria-label="Page précédente"
              className={`hidden sm:flex absolute left-3 lg:left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full border items-center justify-center transition ${
                canGoPrev
                  ? 'bg-slateCard/90 border-slate-700 text-white hover:border-cyberCyan hover:text-cyberCyan shadow-lg cursor-pointer'
                  : 'bg-slateCard/30 border-slate-800/60 text-slate-600 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Affichage d'une ou deux planches */}
            <div
              className={`mx-auto flex items-center justify-center gap-3 sm:gap-4 ${
                visiblePageIndices.length === 2 ? 'max-w-5xl' : 'max-w-2xl'
              }`}
            >
              {visiblePageIndices.map((pageIdx) => {
                const page = PROLOGUE_BD_PAGES[pageIdx];
                const hasFailed = Boolean(failedImages[page.pageNumber]);

                return (
                  <div
                    key={page.pageNumber}
                    className={`relative rounded-lg overflow-hidden border border-slate-800 bg-slateDark shadow-2xl ${
                      visiblePageIndices.length === 2 ? 'w-1/2' : 'w-full'
                    }`}
                  >
                    {!hasFailed ? (
                      <button
                        type="button"
                        onClick={() => setIsFullscreen(true)}
                        className="block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyberCyan"
                        title="Cliquer pour lire en plein écran"
                      >
                        <img
                          src={page.imageSrc}
                          alt={`L'Héritage Anormal BD Prologue — ${page.label} : ${page.title}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [page.pageNumber]: true }))
                          }
                          className="w-full h-auto max-h-[74vh] object-contain mx-auto block"
                        />
                      </button>
                    ) : (
                      <div className="aspect-[3/4] flex flex-col items-center justify-center p-8 text-center bg-slateDark">
                        <BookOpen className="w-10 h-10 text-cyberCyan mb-3" aria-hidden="true" />
                        <p className="font-epic text-lg font-bold text-white">{page.title}</p>
                        <p className="text-xs text-slate-400 mt-2 max-w-xs">
                          Impossible de charger l'aperçu de cette planche pour le moment.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Flèche Suivante (Desktop) */}
            <button
              type="button"
              onClick={handleNext}
              disabled={!canGoNext}
              aria-label="Page suivante"
              className={`hidden sm:flex absolute right-3 lg:right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full border items-center justify-center transition ${
                canGoNext
                  ? 'bg-slateCard/90 border-slate-700 text-white hover:border-cyberCyan hover:text-cyberCyan shadow-lg cursor-pointer'
                  : 'bg-slateCard/30 border-slate-800/60 text-slate-600 cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Barre de navigation & légende de la planche active */}
          <div className="px-5 sm:px-6 py-4 bg-slateDark/90 border-t border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs text-cyberCyan tabular-nums">
                  <span className="font-bold">{pageIndicatorText}</span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-300 truncate">
                    {visiblePageIndices.length === 2
                      ? `${PROLOGUE_BD_PAGES[visiblePageIndices[0]].label} & ${PROLOGUE_BD_PAGES[visiblePageIndices[1]].label}`
                      : `${activePageData.label} — ${activePageData.title}`}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed max-w-3xl">
                  {activePageData.caption}
                </p>
              </div>

              {/* Boutons Précédent / Suivant */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={!canGoPrev}
                  className={`px-3.5 py-2 rounded-lg font-mono text-xs font-semibold border transition inline-flex items-center gap-1.5 whitespace-nowrap ${
                    canGoPrev
                      ? 'bg-void border-slate-700 text-slate-200 hover:border-cyberCyan hover:text-cyberCyan cursor-pointer'
                      : 'bg-void/40 border-slate-800 text-slate-600 cursor-not-allowed'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Précédent</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!canGoNext}
                  className={`px-3.5 py-2 rounded-lg font-mono text-xs font-bold border transition inline-flex items-center gap-1.5 whitespace-nowrap ${
                    canGoNext
                      ? 'bg-cyberCyan border-cyberCyan text-void hover:bg-cyan-300 cursor-pointer'
                      : 'bg-void/40 border-slate-800 text-slate-600 cursor-not-allowed'
                  }`}
                >
                  <span>Suivant</span>
                  <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Bandeau de miniatures cliquables des 6 planches */}
            <div className="pt-3 border-t border-slate-800/80">
              <div
                className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3"
                role="tablist"
                aria-label="Sélectionner une planche de la bande dessinée"
              >
                {PROLOGUE_BD_PAGES.map((page, idx) => {
                  const isActive = visiblePageIndices.includes(idx);
                  return (
                    <button
                      key={page.pageNumber}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectPage(idx)}
                      className={`group text-left rounded-lg overflow-hidden border transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyberCyan ${
                        isActive
                          ? 'border-cyberCyan bg-void shadow-cyan-glow'
                          : 'border-slate-800 bg-void/60 hover:border-slate-600'
                      }`}
                    >
                      <div className="aspect-[3/4] bg-slateDark overflow-hidden">
                        <img
                          src={page.imageSrc}
                          alt={`Miniature ${page.label}`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className={`w-full h-full object-cover transition-transform duration-200 ${
                            isActive ? 'scale-[1.02]' : 'opacity-75 group-hover:opacity-100 group-hover:scale-105'
                          }`}
                        />
                      </div>
                      <div className="px-2 py-1.5 flex items-center justify-between gap-1 font-mono text-[10px] tabular-nums">
                        <span className={`truncate ${isActive ? 'text-cyberCyan font-bold' : 'text-slate-400'}`}>
                          {page.label}
                        </span>
                        <span className="text-slate-500 shrink-0">{page.pageNumber}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Annotation révélée en Mode Code Source */}
            <div className="hidden matrix-annotation font-mono text-[11px] text-cyberCyan bg-void/90 border border-cyberCyan/30 rounded p-2.5">
              [MULTIVERS_ARCHIVE] Format : BD Prologue Tome 1 (6 planches) • Statut : Lecture directe activée •
              Intégrité de la réalité : 0%
            </div>
          </div>
        </div>
        )}

        {/* Vision Jeu Vidéo MMORPG */}
        {(activeFormat === 'all' || activeFormat === 'mmorpg') && (
          <article className="matrix-border rounded-2xl bg-slateCard border border-slate-800 overflow-hidden shadow-2xl">
            <div className="px-5 sm:px-6 py-4 bg-slateDark/90 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-400">
                  <span className="text-glitchPurple font-semibold">Concept Jeu Vidéo</span>
                  <span aria-hidden="true">·</span>
                  <span>MMORPG / LitRPG</span>
                  <span aria-hidden="true">·</span>
                  <span>Scène animée &amp; Illustration</span>
                </div>
                <h3 className="font-epic text-xl sm:text-2xl font-bold text-white mt-1">
                  L'Héritage Anormal — Vision MMORPG
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <div
                  className="inline-flex items-center p-1 rounded-lg bg-void border border-slate-800"
                  role="group"
                  aria-label="Choisir l'affichage MMORPG"
                >
                  <button
                    type="button"
                    onClick={() => setMmoViewMode('video')}
                    className={`px-3 py-1.5 rounded-md font-mono text-xs transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                      mmoViewMode === 'video'
                        ? 'bg-glitchPurple text-white font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Film className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Version animée</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMmoViewMode('image')}
                    className={`px-3 py-1.5 rounded-md font-mono text-xs transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                      mmoViewMode === 'image'
                        ? 'bg-glitchPurple text-white font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Illustration fixe</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setMmoFullscreen(true)}
                  className="px-3.5 py-2 rounded-lg bg-void hover:bg-slate-800 border border-slate-700 hover:border-cyberCyan/60 text-slate-200 hover:text-cyberCyan font-mono text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Mode plein écran</span>
                </button>
              </div>
            </div>

            {/* Aperçu cinématique 16:9 (Vidéo animée ou Illustration fixe) */}
            <div className="bg-void relative overflow-hidden">
              {mmoViewMode === 'video' ? (
                <div className="relative aspect-video w-full bg-void group">
                  <video
                    ref={mmoVideoRef}
                    src={MMO_CONCEPT_VIDEO}
                    poster={MMO_CONCEPT_IMAGE}
                    autoPlay
                    loop
                    muted={isMmoMuted}
                    playsInline
                    onPlay={() => setIsMmoPlaying(true)}
                    onPause={() => setIsMmoPlaying(false)}
                    onClick={handleToggleMmoPlay}
                    className="w-full h-full object-cover cursor-pointer"
                  />

                  {/* Barre de contrôle discrète sur la vidéo */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 sm:px-5 pt-10 pb-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleToggleMmoPlay}
                        aria-label={isMmoPlaying ? 'Mettre en pause la vidéo' : 'Lire la vidéo'}
                        className="px-3 py-1.5 rounded-lg bg-void/85 hover:bg-cyberCyan hover:text-void border border-slate-700 hover:border-cyberCyan text-white font-mono text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        {isMmoPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Lire</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleToggleMmoMute}
                        aria-label={isMmoMuted ? 'Activer le son' : 'Couper le son'}
                        className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                          isMmoMuted
                            ? 'bg-void/85 border-slate-700 text-slate-200 hover:border-cyberCyan hover:text-cyberCyan'
                            : 'bg-cyberCyan/20 border-cyberCyan/60 text-cyberCyan'
                        }`}
                      >
                        {isMmoMuted ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Activer le son</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Son actif</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setMmoFullscreen(true)}
                      aria-label="Afficher la vidéo en plein écran"
                      className="p-2 rounded-lg bg-void/85 hover:bg-slate-800 border border-slate-700 hover:border-cyberCyan text-slate-200 hover:text-cyberCyan transition cursor-pointer"
                      title="Plein écran"
                    >
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : !mmoImageFailed ? (
                <button
                  type="button"
                  onClick={() => setMmoFullscreen(true)}
                  className="block w-full group cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyberCyan"
                  title="Cliquer pour afficher en plein écran"
                >
                  <div className="aspect-video w-full overflow-hidden bg-void">
                    <img
                      src={MMO_CONCEPT_IMAGE}
                      alt="L'Héritage Anormal en version jeu vidéo MMORPG : Ayden et Arthur affrontant Fenris le Corrompu"
                      referrerPolicy="no-referrer"
                      onError={() => setMmoImageFailed(true)}
                      className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-500"
                    />
                  </div>
                </button>
              ) : (
                <div className="aspect-video flex flex-col items-center justify-center p-8 text-center bg-slateDark">
                  <Gamepad2 className="w-10 h-10 text-glitchPurple mb-3" aria-hidden="true" />
                  <p className="font-epic text-lg font-bold text-white">L'Héritage Anormal — Vision MMORPG</p>
                  <p className="text-xs text-slate-400 mt-2 max-w-sm">
                    Impossible de charger l'aperçu visuel pour le moment.
                  </p>
                </div>
              )}
            </div>

            {/* Détails éditoriaux de la scène */}
            <div className="px-5 sm:px-6 py-5 bg-slateDark/90 border-t border-slate-800 space-y-5">
              <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
                Et si Arcadia devenait un véritable MMORPG ? Cette illustration imagine l'univers de{' '}
                <span className="text-white font-medium">L'Héritage Anormal</span> manette en main : Ayden en première
                ligne face à <span className="text-dangerRed font-medium">Fenris le Corrompu</span>, dont le corps se
                disloque en polygones rouges sous les coups de son épée, tandis qu'Arthur déploie son interface
                holographique pour pirater le combat en temps réel.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-800/80">
                <div>
                  <p className="font-mono text-xs text-forgeGold font-semibold mb-1">Avant-Garde &amp; Acier</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Ayden encaisse la charge du boss avec son armure marquée par les combats et manie la lame torsadée{' '}
                    <span className="text-slate-200">L'Anomalie</span>.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-cyberCyan font-semibold mb-1">Piratage en Temps Réel</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Arthur interagit directement avec le code source de la simulation via son gant lumineux et son
                    interface holographique.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-dangerRed font-semibold mb-1">Bestiaire Corrompu</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Les monstres d'Arcadia laissent apparaître les failles géométriques du moteur lorsqu'ils subissent
                    des dégâts critiques.
                  </p>
                </div>
              </div>

              <div className="hidden matrix-annotation font-mono text-[11px] text-cyberCyan bg-void/90 border border-cyberCyan/30 rounded p-2.5">
                [MULTIVERS_SIM] Rendu : Client MMORPG Arcadia • Boss actif : FENRIS_THE_CORRUPTED (13550 HP) • Flux
                holographique synchronisé
              </div>
            </div>
          </article>
        )}
        </div>
      </div>

      {/* Mode Plein Écran (Lightbox de lecture haute définition) */}
      {isFullscreen && (
        <div
          className="fixed inset-0 z-50 bg-void/95 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Lecture plein écran — Prologue : La Fissure dans le Réel"
        >
          {/* Barre supérieure du plein écran */}
          <div className="px-4 sm:px-6 py-3 bg-slateDark/95 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <p className="font-epic font-bold text-sm sm:text-base text-white truncate">
                Prologue : La Fissure dans le Réel
              </p>
              <p className="font-mono text-xs text-cyberCyan tabular-nums">
                {pageIndicatorText} · {activePageData.title}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Contrôles de zoom */}
              <div className="hidden sm:inline-flex items-center gap-1 bg-void border border-slate-800 rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => handleToggleZoom(-0.25)}
                  disabled={zoomLevel <= 1}
                  aria-label="Dézoomer"
                  className="p-1.5 rounded text-slate-300 hover:text-cyberCyan disabled:text-slate-600 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomOut className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-xs text-slate-300 w-11 text-center tabular-nums">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => handleToggleZoom(0.25)}
                  disabled={zoomLevel >= 2}
                  aria-label="Zoomer"
                  className="p-1.5 rounded text-slate-300 hover:text-cyberCyan disabled:text-slate-600 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Bascule Simple/Double sur desktop */}
              <button
                type="button"
                onClick={() => {
                  setZoomLevel(1);
                  setViewMode((prev) => (prev === 'single' ? 'double' : 'single'));
                }}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-void hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-cyberCyan font-mono text-xs transition cursor-pointer whitespace-nowrap"
              >
                {viewMode === 'single' ? (
                  <>
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Double page</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Simple page</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCloseFullscreen}
                aria-label="Quitter le mode plein écran"
                className="px-3 py-2 rounded-lg bg-slateCard hover:bg-slate-800 border border-slate-700 hover:border-cyberCyan text-white font-mono text-xs transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Minimize2 className="w-3.5 h-3.5 hidden sm:block" aria-hidden="true" />
                <X className="w-4 h-4 sm:hidden" aria-hidden="true" />
                <span>Fermer</span>
              </button>
            </div>
          </div>

          {/* Zone d'image plein écran scrollable quand zoomée */}
          <div
            className="flex-1 overflow-auto relative flex items-center justify-center p-4 sm:p-6"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex items-center justify-center gap-3 transition-transform duration-150 origin-top"
              style={{
                width: `${zoomLevel * 100}%`,
                maxWidth: viewMode === 'double' && visiblePageIndices.length === 2 ? `${zoomLevel * 1240}px` : `${zoomLevel * 760}px`,
              }}
            >
              {visiblePageIndices.map((pageIdx) => {
                const page = PROLOGUE_BD_PAGES[pageIdx];
                return (
                  <img
                    key={page.pageNumber}
                    src={page.imageSrc}
                    alt={`L'Héritage Anormal BD Prologue — ${page.label} : ${page.title}`}
                    referrerPolicy="no-referrer"
                    className={`rounded-md shadow-2xl border border-slate-800 object-contain ${
                      visiblePageIndices.length === 2 ? 'w-1/2 max-h-[82vh]' : 'w-full'
                    } ${zoomLevel === 1 ? 'max-h-[82vh]' : 'h-auto'}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Barre de navigation inférieure du plein écran */}
          <div className="px-4 sm:px-6 py-3 bg-slateDark/95 border-t border-slate-800 flex items-center justify-between gap-4 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canGoPrev}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold border transition inline-flex items-center gap-1.5 ${
                canGoPrev
                  ? 'bg-void border-slate-700 text-white hover:border-cyberCyan hover:text-cyberCyan cursor-pointer'
                  : 'bg-void/40 border-slate-800 text-slate-600 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Précédent</span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5">
              {PROLOGUE_BD_PAGES.map((page, idx) => {
                const active = visiblePageIndices.includes(idx);
                return (
                  <button
                    key={page.pageNumber}
                    type="button"
                    onClick={() => handleSelectPage(idx)}
                    className={`w-8 h-8 rounded-md font-mono text-xs tabular-nums transition cursor-pointer ${
                      active
                        ? 'bg-cyberCyan text-void font-bold'
                        : 'bg-void border border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
                    }`}
                    title={`${page.label} — ${page.title}`}
                  >
                    {page.pageNumber}
                  </button>
                );
              })}
            </div>

            <span className="sm:hidden font-mono text-xs text-slate-300 tabular-nums">{pageIndicatorText}</span>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canGoNext}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-bold border transition inline-flex items-center gap-1.5 ${
                canGoNext
                  ? 'bg-cyberCyan border-cyberCyan text-void hover:bg-cyan-300 cursor-pointer'
                  : 'bg-void/40 border-slate-800 text-slate-600 cursor-not-allowed'
              }`}
            >
              <span>Suivant</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Mode Plein Écran pour l'illustration MMORPG */}
      {mmoFullscreen && (
        <div
          className="fixed inset-0 z-50 bg-void/95 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu plein écran — L'Héritage Anormal Vision MMORPG"
          onClick={() => setMmoFullscreen(false)}
        >
          <div
            className="px-4 sm:px-6 py-3 bg-slateDark/95 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="font-epic font-bold text-sm sm:text-base text-white truncate">
                L'Héritage Anormal — Vision MMORPG
              </p>
              <p className="font-mono text-xs text-glitchPurple">
                Concept Jeu Vidéo · Combat contre Fenris le Corrompu
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMmoFullscreen(false)}
              aria-label="Fermer l'aperçu MMORPG"
              className="px-3 py-2 rounded-lg bg-slateCard hover:bg-slate-800 border border-slate-700 hover:border-cyberCyan text-white font-mono text-xs transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Minimize2 className="w-3.5 h-3.5 hidden sm:block" aria-hidden="true" />
              <X className="w-4 h-4 sm:hidden" aria-hidden="true" />
              <span>Fermer</span>
            </button>
          </div>

          <div
            className="flex-1 flex items-center justify-center p-4 sm:p-8 overflow-auto"
            onClick={() => setMmoFullscreen(false)}
          >
            {mmoViewMode === 'video' ? (
              <video
                src={MMO_CONCEPT_VIDEO}
                poster={MMO_CONCEPT_IMAGE}
                controls
                autoPlay
                loop
                playsInline
                onClick={(e) => e.stopPropagation()}
                className="max-w-full max-h-[85vh] rounded-xl border border-slate-800 shadow-2xl bg-void"
              />
            ) : (
              <img
                src={MMO_CONCEPT_IMAGE}
                alt="L'Héritage Anormal en version jeu vidéo MMORPG : Ayden et Arthur affrontant Fenris le Corrompu"
                referrerPolicy="no-referrer"
                onClick={(e) => e.stopPropagation()}
                className="max-w-full max-h-[85vh] object-contain rounded-xl border border-slate-800 shadow-2xl"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
