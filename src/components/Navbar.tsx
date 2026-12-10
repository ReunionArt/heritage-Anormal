import { useState } from 'react';
import { Menu, Terminal, X } from 'lucide-react';

interface NavbarProps {
  onOpenVip: () => void;
}

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil', mobileLabel: 'Accueil' },
  { href: '#romans', label: 'Les Romans', mobileLabel: 'Les Romans' },
  { href: '#codex', label: 'Codex', mobileLabel: 'Codex & Personnages' },
  { href: '#musique', label: 'Expérience Sonore', mobileLabel: 'Expérience Sonore (OST)' },
  { href: '#multivers', label: 'Multivers', mobileLabel: 'Multivers (BD & MMORPG)' },
  { href: '#auteur', label: "L'Auteur", mobileLabel: "L'Auteur & Contact" },
];

export function Navbar({ onOpenVip }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-void/85 backdrop-blur-md border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Logo / Identité */}
          <a href="#accueil" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-lg bg-slateCard border border-cyberCyan/40 flex items-center justify-center shadow-cyan-glow group-hover:border-cyberCyan transition">
              <svg
                className="w-5 h-5 text-cyberCyan"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
                <line x1="12" y1="22" x2="12" y2="12" />
                <polyline points="21 7 12 12 3 7" />
              </svg>
            </div>
            <div>
              <span className="font-epic font-bold text-base sm:text-lg tracking-wider text-white block leading-none whitespace-nowrap">
                L'HÉRITAGE ANORMAL
              </span>
              <span className="font-mono text-[10px] text-cyberCyan tracking-widest uppercase block mt-0.5 whitespace-nowrap">
                SYS.ARCADIA // QUINN G.
              </span>
            </div>
          </a>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center space-x-0.5 lg:space-x-1.5" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-medium text-slate-300 hover:text-cyberCyan hover:bg-slate-800/50 transition whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Bouton VIP & Menu Mobile */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenVip}
              className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-cyberCyan/20 to-glitchPurple/20 border border-cyberCyan/60 hover:border-cyberCyan text-cyberCyan font-mono text-xs font-semibold tracking-wider uppercase shadow-cyan-glow hover:bg-cyberCyan hover:text-void transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Liste VIP</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyberCyan cursor-pointer"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile Déroulant */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden bg-slateDark border-b border-slate-800 px-4 pt-2 pb-4 space-y-1"
          aria-label="Navigation mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-cyberCyan transition"
            >
              {link.mobileLabel}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
