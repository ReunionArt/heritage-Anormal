import { useEffect, useRef, useState } from 'react';

export type ArcadiaSectionId = 'accueil' | 'romans' | 'codex' | 'musique' | 'multivers' | 'auteur';

export interface SectionStatusMeta {
  id: ArcadiaSectionId;
  label: string;
  status: string;
  accentClass: string;
  dotClass: string;
}

export const ARCADIA_SECTIONS: SectionStatusMeta[] = [
  {
    id: 'accueil',
    label: 'Accueil',
    status: 'MAILLAGE ACTIF',
    accentClass: 'text-cyberCyan',
    dotClass: 'bg-cyberCyan',
  },
  {
    id: 'romans',
    label: 'Romans',
    status: 'ARCHIVE LITTÉRAIRE',
    accentClass: 'text-forgeGold',
    dotClass: 'bg-forgeGold',
  },
  {
    id: 'codex',
    label: 'Codex',
    status: 'DÉCOMPILATION ANATOMIQUE',
    accentClass: 'text-cyberCyan',
    dotClass: 'bg-cyberCyan',
  },
  {
    id: 'musique',
    label: 'Sonore',
    status: 'VIOLATION CLASSE 1',
    accentClass: 'text-glitchPurple',
    dotClass: 'bg-glitchPurple',
  },
  {
    id: 'multivers',
    label: 'Multivers',
    status: 'FAILLE MULTIVERS',
    accentClass: 'text-dangerRed',
    dotClass: 'bg-dangerRed',
  },
  {
    id: 'auteur',
    label: 'Auteur',
    status: 'ACCÈS NEXUS',
    accentClass: 'text-emerald-400',
    dotClass: 'bg-emerald-400',
  },
];

export interface ArcadiaScrollState {
  progress: number; // 0 à 100
  activeSection: SectionStatusMeta;
  overload: number; // 0 à 1 (vitesse de scroll)
  statusGlitching: boolean;
}

export function useArcadiaScroll(matrixMode: boolean): ArcadiaScrollState {
  const [progress, setProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<ArcadiaSectionId>('accueil');
  const [overload, setOverload] = useState(0);
  const [statusGlitching, setStatusGlitching] = useState(false);

  const prevSectionRef = useRef<ArcadiaSectionId>('accueil');
  const statusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let currentOverload = 0;
    let rafId: number | null = null;
    let decayRafId: number | null = null;
    let lastCommittedProgress = -1;
    let lastCommittedOverload = 0;

    const updateDecompileVars = () => {
      const vh = window.innerHeight || 800;
      const sections = document.querySelectorAll<HTMLElement>('[data-decompile-section]');

      sections.forEach((el) => {
        if (matrixMode) {
          el.style.setProperty('--decompile', '1');
          return;
        }
        const rect = el.getBoundingClientRect();
        // Débute organique à l'entrée de la section, se décompile progressivement vers le wireframe en descendant
        const totalTravel = Math.max(rect.height * 0.72, vh * 0.65);
        const passed = vh * 0.55 - rect.top;
        const ratio = Math.max(0, Math.min(1, passed / totalTravel));
        el.style.setProperty('--decompile', ratio.toFixed(3));
      });
    };

    const detectActiveSection = (): ArcadiaSectionId => {
      const anchorY = window.innerHeight * 0.36;
      let chosen: ArcadiaSectionId = 'accueil';

      for (const sec of ARCADIA_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          chosen = sec.id;
        }
      }

      // Si tout en bas de la page, forcer la dernière section (ACCÈS NEXUS)
      const docHeight = document.documentElement.scrollHeight;
      if (window.scrollY + window.innerHeight >= docHeight - 24) {
        chosen = 'auteur';
      }

      return chosen;
    };

    const applyOverloadToRoot = (value: number, direction: number) => {
      const root = document.documentElement;
      if (prefersReducedMotion || value < 0.04) {
        root.style.setProperty('--scroll-overload', '0');
        root.style.setProperty('--scroll-shift', '0px');
        return;
      }
      root.style.setProperty('--scroll-overload', value.toFixed(3));
      const shiftPx = (direction >= 0 ? 1 : -1) * Math.min(3.5, value * 3.5);
      root.style.setProperty('--scroll-shift', `${shiftPx.toFixed(2)}px`);
    };

    const startDecayLoop = (direction: number) => {
      if (decayRafId !== null) return;

      const stepDecay = () => {
        currentOverload *= 0.84;
        if (currentOverload < 0.03) {
          currentOverload = 0;
          applyOverloadToRoot(0, 0);
          if (lastCommittedOverload !== 0) {
            lastCommittedOverload = 0;
            setOverload(0);
          }
          decayRafId = null;
          return;
        }

        applyOverloadToRoot(currentOverload, direction);
        const rounded = Math.round(currentOverload * 20) / 20;
        if (rounded !== lastCommittedOverload) {
          lastCommittedOverload = rounded;
          setOverload(rounded);
        }
        decayRafId = window.requestAnimationFrame(stepDecay);
      };

      decayRafId = window.requestAnimationFrame(stepDecay);
    };

    const computeFrame = () => {
      rafId = null;
      const now = performance.now();
      const scrollY = window.scrollY;
      const deltaY = scrollY - lastScrollY;
      const deltaT = Math.max(16, now - lastTime);

      // Progression globale 0 -> 100
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const nextProgress = Math.max(0, Math.min(100, Math.round((scrollY / maxScroll) * 100)));
      if (nextProgress !== lastCommittedProgress) {
        lastCommittedProgress = nextProgress;
        setProgress(nextProgress);
      }

      // Section traversée & glitch chromatique au changement de statut
      const nextSection = detectActiveSection();
      if (nextSection !== prevSectionRef.current) {
        prevSectionRef.current = nextSection;
        setActiveSectionId(nextSection);
        if (!prefersReducedMotion) {
          setStatusGlitching(true);
          if (statusTimerRef.current !== null) {
            window.clearTimeout(statusTimerRef.current);
          }
          statusTimerRef.current = window.setTimeout(() => {
            setStatusGlitching(false);
          }, 420);
        }
      }

      // Décompilation du décor par section
      updateDecompileVars();

      // Vitesse de scroll (px/ms) : calme en dessous de 1.15 px/ms, surcharge au-dessus
      if (!prefersReducedMotion) {
        const speed = Math.abs(deltaY) / deltaT;
        if (speed > 1.15) {
          const spike = Math.min(1, (speed - 1.15) / 3.4);
          currentOverload = Math.max(currentOverload, spike);
          applyOverloadToRoot(currentOverload, deltaY);
          const rounded = Math.round(currentOverload * 20) / 20;
          if (rounded !== lastCommittedOverload) {
            lastCommittedOverload = rounded;
            setOverload(rounded);
          }
          startDecayLoop(deltaY);
        }
      }

      lastScrollY = scrollY;
      lastTime = now;
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(computeFrame);
      }
    };

    // Initialisation immédiate
    computeFrame();

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (decayRafId !== null) window.cancelAnimationFrame(decayRafId);
      if (statusTimerRef.current !== null) window.clearTimeout(statusTimerRef.current);
      document.documentElement.style.setProperty('--scroll-overload', '0');
      document.documentElement.style.setProperty('--scroll-shift', '0px');
    };
  }, [matrixMode]);

  const activeSection =
    ARCADIA_SECTIONS.find((sec) => sec.id === activeSectionId) ?? ARCADIA_SECTIONS[0];

  return {
    progress,
    activeSection,
    overload,
    statusGlitching,
  };
}
