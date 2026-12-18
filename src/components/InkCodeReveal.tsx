import { useEffect, useRef, useState } from 'react';

const CODE_GLYPHS = '01#@%$§∆λ∑<>[]/|\\░▒';

interface InkCodeRevealProps {
  text: string;
  className?: string;
  /** Permet de relancer la compilation quand un contenu dynamique change (ex: citation du Codex ou paroles OST). */
  retriggerKey?: string | number;
  /** Durée totale de compilation en millisecondes (défaut : 720ms). */
  durationMs?: number;
  /** Lance immédiatement au montage sans attendre l'IntersectionObserver (idéal pour le Hero). */
  immediate?: boolean;
}

function scrambleText(target: string, revealedCount: number): string {
  let out = '';
  for (let i = 0; i < target.length; i += 1) {
    const ch = target[i];
    if (ch === ' ' || ch === '\n' || ch === '\t') {
      out += ch;
    } else if (i < revealedCount) {
      out += ch;
    } else {
      // Déterministe léger + variation temporelle pour un rendu « compilation de code »
      const glyphIdx = Math.floor(Math.random() * CODE_GLYPHS.length);
      out += CODE_GLYPHS[glyphIdx];
    }
  }
  return out;
}

/**
 * Révélation « Encre & Code » :
 * Les titres et citations entrent dans le viewport sous forme de fragments de code
 * qui se compilent progressivement en texte lisible, suivis d'un bref écho fantôme chromatique.
 */
export function InkCodeReveal({
  text,
  className = '',
  retriggerKey,
  durationMs = 720,
  immediate = false,
}: InkCodeRevealProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [hasEntered, setHasEntered] = useState(immediate);
  const [displayText, setDisplayText] = useState(text);
  const [echoActive, setEchoActive] = useState(false);

  // Observer l'entrée dans la zone de lecture
  useEffect(() => {
    if (immediate) {
      setHasEntered(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  // Animation de compilation caractère par caractère
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hasEntered || prefersReducedMotion) {
      setDisplayText(text);
      setEchoActive(false);
      return;
    }

    let rafId = 0;
    let echoTimer: number | null = null;
    const startTime = performance.now();
    const totalLen = text.length;
    let lastFrameTime = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);

      if (progress >= 1) {
        setDisplayText(text);
        setEchoActive(true);
        echoTimer = window.setTimeout(() => {
          setEchoActive(false);
        }, 460);
        return;
      }

      // Cadence ~30fps pour que les glyphes soient lisibles et élégants (pas frénétiques)
      if (now - lastFrameTime >= 32) {
        lastFrameTime = now;
        const eased = 1 - Math.pow(1 - progress, 2.2);
        const revealedCount = Math.floor(eased * totalLen);
        setDisplayText(scrambleText(text, revealedCount));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    setEchoActive(false);
    setDisplayText(scrambleText(text, 0));
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (echoTimer !== null) window.clearTimeout(echoTimer);
    };
  }, [hasEntered, text, retriggerKey, durationMs]);

  return (
    <span
      ref={containerRef}
      className={`relative inline ${echoActive ? 'ink-code-echo' : ''} ${className}`}
      data-text={text}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}
