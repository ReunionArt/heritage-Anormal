import { useEffect, useState } from 'react';
import { Bell, BookOpen, CheckCircle2, Compass, GitBranch, Maximize2, PenTool, X } from 'lucide-react';
import { BOOKS_DATA, BookItem, BookStatus, ExcerptKey } from '../data/universeData';
import { publicAsset } from '../utils/assetUrl';
import { InkCodeReveal } from './InkCodeReveal';
import { ScrollDecompileLayer } from './ScrollDecompileLayer';

const BOOK_COVER_IMAGES: Partial<Record<string, string>> = {
  'livre-1': publicAsset('assets/aistudio/L_e_veil_des_anormaux_Quinn_G_6c2b2626.png'),
  'livre-2': publicAsset('assets/aistudio/Le_chemin_de_l_epee_quinn_G_ed573398.png'),
};

interface BooksSectionProps {
  onOpenExcerpt: (key: ExcerptKey) => void;
  onOpenVip: () => void;
}

type BookFilter = 'all' | BookStatus;

const FILTERS: { id: BookFilter; label: string }[] = [
  { id: 'all', label: 'Tous (4)' },
  { id: 'termine', label: 'Terminé / Prêt' },
  { id: 'encours', label: 'En cours' },
  { id: 'projet', label: 'En projet' },
];

function BookCoverArtwork({
  book,
  onPreviewCover,
}: {
  book: BookItem;
  onPreviewCover: (book: BookItem, src: string) => void;
}) {
  const coverSrc = BOOK_COVER_IMAGES[book.id];

  if (book.id === 'livre-1' && coverSrc) {
    return (
      <button
        type="button"
        onClick={() => onPreviewCover(book, coverSrc)}
        className="w-full sm:w-52 md:w-56 shrink-0 bg-[#0c1424] relative overflow-hidden border-b sm:border-b-0 sm:border-r border-slate-800 aspect-[2/3] sm:aspect-auto sm:min-h-[320px] cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyberCyan"
        title={`Agrandir la couverture — ${book.fullTitle}`}
      >
        <img
          src={coverSrc}
          alt={`Couverture officielle — ${book.fullTitle} par Quinn G.`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void/45 via-transparent to-transparent pointer-events-none" />
        {/* Logo officiel du Livre I conservé en médaillon */}
        <div
          className="absolute bottom-3 right-3 w-11 h-11 rounded-xl bg-void/85 backdrop-blur-sm border border-cyberCyan/50 shadow-cyan-glow flex items-center justify-center p-1.5"
          title="Emblème du Livre I"
        >
          <svg className="w-full h-full text-cyberCyan" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <polygon
              points="50,12 85,32 85,72 50,92 15,72 15,32"
              stroke="#00f0ff"
              strokeWidth="2.5"
              fill="rgba(0,240,255,0.12)"
            />
            <line x1="50" y1="52" x2="50" y2="92" stroke="#00f0ff" strokeWidth="2" />
            <polyline points="85,32 50,52 15,32" stroke="#00f0ff" strokeWidth="2" />
            <path d="M35 78 L68 22" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M58 26 L72 34" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="50" cy="52" r="5.5" fill="#8b5cf6" />
          </svg>
        </div>
        <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-lg bg-void/70 backdrop-blur-sm border border-slate-700/80 text-slate-200 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </button>
    );
  }

  if (book.id === 'livre-2' && coverSrc) {
    return (
      <button
        type="button"
        onClick={() => onPreviewCover(book, coverSrc)}
        className="w-full sm:w-52 md:w-56 shrink-0 bg-[#141720] relative overflow-hidden border-b sm:border-b-0 sm:border-r border-slate-800 aspect-[2/3] sm:aspect-auto sm:min-h-[320px] cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forgeGold"
        title={`Agrandir la couverture — ${book.fullTitle}`}
      >
        <img
          src={coverSrc}
          alt={`Couverture officielle — ${book.fullTitle} par Quinn G.`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void/45 via-transparent to-transparent pointer-events-none" />
        {/* Logo officiel du Livre II conservé en médaillon */}
        <div
          className="absolute bottom-3 right-3 w-11 h-11 rounded-xl bg-void/85 backdrop-blur-sm border border-forgeAmber/50 shadow-amber-glow flex items-center justify-center p-1.5"
          title="Emblème du Livre II"
        >
          <svg className="w-full h-full text-forgeGold" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="34" stroke="#d97706" strokeWidth="2" strokeDasharray="6 4" />
            <path d="M50 14 L54 68 L50 76 L46 68 Z" fill="rgba(245,158,11,0.3)" stroke="#f59e0b" strokeWidth="2.5" />
            <line x1="34" y1="68" x2="66" y2="68" stroke="#00f0ff" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="50" y1="76" x2="50" y2="88" stroke="#f59e0b" strokeWidth="3.5" />
          </svg>
        </div>
        <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-lg bg-void/70 backdrop-blur-sm border border-slate-700/80 text-slate-200 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </button>
    );
  }

  if (book.id === 'livre-3') {
    return (
      <div className="sm:w-52 md:w-56 shrink-0 bg-gradient-to-br from-[#190d29] via-[#260d1c] to-[#0a0f1c] p-5 flex flex-col justify-between relative overflow-hidden border-b sm:border-b-0 sm:border-r border-slate-800 min-h-[240px]">
        <div className="absolute inset-0 opacity-20 matrix-grid" />
        <svg
          className="w-24 h-24 mx-auto my-auto text-glitchPurple group-hover:scale-105 transition duration-500"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="50" cy="50" r="32" stroke="#8b5cf6" strokeWidth="2" />
          <circle cx="50" cy="50" r="20" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="50" cy="50" r="8" fill="#00f0ff" className="animate-pulse" />
          <line x1="10" y1="50" x2="30" y2="50" stroke="#00f0ff" strokeWidth="1.5" />
          <line x1="70" y1="50" x2="90" y2="50" stroke="#00f0ff" strokeWidth="1.5" />
        </svg>
        <div className="relative z-10 text-center">
          <span className="font-mono text-[10px] tracking-widest text-glitchPurple uppercase block">
            {book.romanNum}
          </span>
          <span className="font-epic font-bold text-sm text-white leading-tight block mt-1">{book.shortTitle}</span>
          <span className="font-mono text-[9px] text-slate-400 block mt-2">QUINN G.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="sm:w-52 md:w-56 shrink-0 bg-gradient-to-br from-[#141416] via-[#1f1315] to-[#090a0f] p-5 flex flex-col justify-between relative overflow-hidden border-b sm:border-b-0 sm:border-r border-slate-800 min-h-[240px]">
      <div className="absolute inset-0 opacity-20 matrix-grid" />
      <svg
        className="w-24 h-24 mx-auto my-auto text-slate-400 group-hover:scale-105 transition duration-500"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="50,15 82,78 18,78" stroke="#94a3b8" strokeWidth="1.5" fill="rgba(148,163,184,0.06)" />
        <line x1="28" y1="60" x2="72" y2="60" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="50" cy="44" r="4" fill="#f59e0b" />
      </svg>
      <div className="relative z-10 text-center">
        <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase block">{book.romanNum}</span>
        <span className="font-epic font-bold text-sm text-white leading-tight block mt-1">{book.shortTitle}</span>
        <span className="font-mono text-[9px] text-slate-500 block mt-2">QUINN G.</span>
      </div>
    </div>
  );
}

export function BooksSection({ onOpenExcerpt, onOpenVip }: BooksSectionProps) {
  const [activeFilter, setActiveFilter] = useState<BookFilter>('all');
  const [previewCover, setPreviewCover] = useState<{ title: string; src: string } | null>(null);

  useEffect(() => {
    if (!previewCover) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCover(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCover]);

  const filteredBooks =
    activeFilter === 'all' ? BOOKS_DATA : BOOKS_DATA.filter((book) => book.status === activeFilter);

  const getHoverBorder = (accent: BookItem['accent']) => {
    switch (accent) {
      case 'cyan':
        return 'hover:border-cyberCyan/60';
      case 'amber':
        return 'hover:border-forgeAmber/60';
      case 'purple':
        return 'hover:border-glitchPurple/60';
      default:
        return 'hover:border-slate-600';
    }
  };

  const getMatrixAnnotationStyle = (accent: BookItem['accent']) => {
    switch (accent) {
      case 'cyan':
        return 'text-cyberCyan border-cyberCyan/30';
      case 'amber':
        return 'text-forgeGold border-amber-500/30';
      case 'purple':
        return 'text-glitchPurple border-purple-500/30';
      default:
        return 'text-slate-300 border-slate-700';
    }
  };

  const renderStatusBadge = (book: BookItem) => {
    if (book.id === 'livre-1') {
      return (
        <span className="px-2.5 py-1 rounded-md font-mono text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{book.statusLabel}</span>
        </span>
      );
    }
    if (book.id === 'livre-2') {
      return (
        <span className="px-2.5 py-1 rounded-md font-mono text-[11px] font-bold bg-amber-500/15 text-forgeGold border border-amber-500/40 inline-flex items-center gap-1.5">
          <PenTool className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{book.statusLabel}</span>
        </span>
      );
    }
    if (book.id === 'livre-3') {
      return (
        <span className="px-2.5 py-1 rounded-md font-mono text-[11px] font-bold bg-purple-500/15 text-glitchPurple border border-purple-500/40 inline-flex items-center gap-1.5">
          <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{book.statusLabel}</span>
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-md font-mono text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700 inline-flex items-center gap-1.5">
        <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{book.statusLabel}</span>
      </span>
    );
  };

  return (
    <section
      id="romans"
      data-decompile-section
      className="py-20 bg-slateDark/60 border-y border-slate-800/80 relative overflow-hidden"
    >
      <ScrollDecompileLayer variant="books" tagLeft="TOME.ARCHIVE // 01-04" tagRight="INK_TO_VECTOR" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* En-tête de section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="scroll-overload-reactive">
            <span className="font-mono text-xs text-cyberCyan uppercase tracking-widest block mb-2">
              // ARCHIVES LITTÉRAIRES
            </span>
            <h2 className="font-epic text-3xl sm:text-4xl font-bold text-white">
              La Saga{' '}
              <span className="text-forgeGold">
                <InkCodeReveal text="L'Héritage Anormal" />
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Une épopée en quatre actes où la Dark Fantasy brutale se fissure pour laisser apparaître les rouages d'une
              simulation en perdition.
            </p>
          </div>

          {/* Filtres Interactifs */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer les romans par statut">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-cyberCyan text-void'
                      : 'bg-slateCard text-slate-300 border border-slate-700 hover:border-cyberCyan'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grille des 4 Tomes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredBooks.map((book) => (
            <article
              key={book.id}
              className={`matrix-border rounded-2xl bg-slateCard border border-slate-800 overflow-hidden flex flex-col sm:flex-row transition group ${getHoverBorder(
                book.accent,
              )}`}
            >
              <BookCoverArtwork
                book={book}
                onPreviewCover={(b, src) => setPreviewCover({ title: b.fullTitle, src })}
              />

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    {renderStatusBadge(book)}
                    <span className="font-mono text-xs text-slate-400">{book.metaRight}</span>
                  </div>

                  <h3 className="font-epic text-xl font-bold text-white mb-2">{book.fullTitle}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">{book.synopsis}</p>

                  <div
                    className={`hidden matrix-annotation font-mono text-[11px] bg-void/80 border rounded p-2 mb-4 ${getMatrixAnnotationStyle(
                      book.accent,
                    )}`}
                  >
                    {book.matrixLog}
                  </div>

                  {/* Tropes */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {book.tropes.map((trope) => (
                      <span
                        key={trope}
                        className="px-2 py-0.5 rounded bg-void text-slate-400 font-mono text-[10px] border border-slate-800"
                      >
                        {trope}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pied de carte selon le livre */}
                {book.id === 'livre-1' && book.excerptKey && (
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onOpenExcerpt(book.excerptKey!)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-cyberCyan/15 hover:bg-cyberCyan text-cyberCyan hover:text-void border border-cyberCyan/50 font-mono text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Lire le Prologue</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenVip}
                      className="py-2.5 px-3.5 rounded-xl bg-void hover:bg-slate-800 text-forgeGold border border-forgeAmber/40 font-mono text-xs transition cursor-pointer inline-flex items-center justify-center"
                      title="Être alerté de la sortie"
                      aria-label="Être alerté de la sortie du Livre I"
                    >
                      <Bell className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {book.id === 'livre-2' && book.excerptKey && (
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onOpenExcerpt(book.excerptKey!)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-forgeAmber/15 hover:bg-forgeAmber text-forgeGold hover:text-void border border-forgeAmber/50 font-mono text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Lire le Prologue</span>
                    </button>
                  </div>
                )}

                {book.id === 'livre-3' && (
                  <div className="pt-3 border-t border-slate-800/80">
                    <div className="flex justify-between font-mono text-[11px] text-slate-400 mb-1.5">
                      <span>Compilation du manuscrit</span>
                      <span className="text-glitchPurple">En progression</span>
                    </div>
                    <div className="w-full h-1.5 bg-void rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-glitchPurple to-cyberCyan"
                        style={{ width: `${book.progressPercent ?? 55}%` }}
                      />
                    </div>
                  </div>
                )}

                {book.id === 'livre-4' && (
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-slate-500">Bible narrative structurée</span>
                    <button
                      type="button"
                      onClick={onOpenVip}
                      className="font-mono text-xs text-cyberCyan hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Suivre l'avancée &rarr;
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Aperçu grand format d'une couverture */}
      {previewCover && (
        <div
          className="fixed inset-0 z-50 bg-void/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Couverture — ${previewCover.title}`}
          onClick={() => setPreviewCover(null)}
        >
          <div
            className="relative max-w-lg w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewCover(null)}
              aria-label="Fermer l'aperçu de la couverture"
              className="self-end mb-3 px-3 py-1.5 rounded-lg bg-slateCard border border-slate-700 hover:border-cyberCyan text-slate-200 hover:text-cyberCyan font-mono text-xs transition cursor-pointer inline-flex items-center gap-1.5"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Fermer</span>
            </button>
            <img
              src={previewCover.src}
              alt={`Couverture officielle — ${previewCover.title}`}
              referrerPolicy="no-referrer"
              className="w-full max-h-[84vh] object-contain rounded-xl border border-slate-700 shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
