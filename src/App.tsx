/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AudioSection } from './components/AudioSection';
import { AuthorSection } from './components/AuthorSection';
import { BooksSection } from './components/BooksSection';
import { CodexSection } from './components/CodexSection';
import { HeroSection } from './components/HeroSection';
import { MatrixScrollGauge } from './components/MatrixScrollGauge';
import { ExcerptModal, VipModal } from './components/Modals';
import { MultiverseSection } from './components/MultiverseSection';
import { Navbar } from './components/Navbar';
import { ScrollOverloadGlitch } from './components/ScrollOverloadGlitch';
import { ExcerptKey } from './data/universeData';
import { useArcadiaScroll } from './hooks/useArcadiaScroll';

export default function App() {
  const [matrixMode, setMatrixMode] = useState(false);
  const [activeExcerpt, setActiveExcerpt] = useState<ExcerptKey | null>(null);
  const [vipModalOpen, setVipModalOpen] = useState(false);
  const scrollState = useArcadiaScroll(matrixMode);

  return (
    <div className={`min-h-screen flex flex-col ${matrixMode ? 'matrix-mode' : ''}`}>
      <Navbar onOpenVip={() => setVipModalOpen(true)} />
      <MatrixScrollGauge
        progress={scrollState.progress}
        activeSection={scrollState.activeSection}
        overload={scrollState.overload}
        statusGlitching={scrollState.statusGlitching}
      />
      <ScrollOverloadGlitch overload={scrollState.overload} />

      <main className="flex-1">
        <HeroSection
          matrixMode={matrixMode}
          onToggleMatrixMode={() => setMatrixMode((prev) => !prev)}
          onOpenExcerpt={(key) => setActiveExcerpt(key)}
          onOpenVip={() => setVipModalOpen(true)}
        />

        <BooksSection
          onOpenExcerpt={(key) => setActiveExcerpt(key)}
          onOpenVip={() => setVipModalOpen(true)}
        />

        <CodexSection />

        <AudioSection />

        <MultiverseSection />

        <AuthorSection onOpenVip={() => setVipModalOpen(true)} />
      </main>

      <footer className="bg-void border-t border-slate-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-epic font-bold text-sm text-white">L'HÉRITAGE ANORMAL</span>
            <span className="text-slate-600" aria-hidden="true">
              |
            </span>
            <span className="font-mono text-xs text-slate-400">
              © 2025-2026 Quinn G. — Tous droits réservés.
            </span>
          </div>
          <div className="font-mono text-xs text-slate-500">
            SYS.STATUS : <span className="text-cyberCyan">ANOMALIE_ACTIVE</span> • Saint-Denis, La Réunion
          </div>
        </div>
      </footer>

      <ExcerptModal
        excerptKey={activeExcerpt}
        onClose={() => setActiveExcerpt(null)}
        onSwitchToVip={() => setVipModalOpen(true)}
      />

      <VipModal isOpen={vipModalOpen} onClose={() => setVipModalOpen(false)} />
    </div>
  );
}
