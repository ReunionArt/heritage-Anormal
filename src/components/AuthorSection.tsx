import { Award, Feather, Link2, MailOpen, Send } from 'lucide-react';
import { InkCodeReveal } from './InkCodeReveal';
import { ScrollDecompileLayer } from './ScrollDecompileLayer';

interface AuthorSectionProps {
  onOpenVip: () => void;
}

export function AuthorSection({ onOpenVip }: AuthorSectionProps) {
  return (
    <section id="auteur" data-decompile-section className="py-20 relative overflow-hidden">
      <ScrollDecompileLayer variant="author" tagLeft="NEXUS.CORE // AUTHOR" tagRight="ROOT_ACCESS_GRANTED" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="matrix-border rounded-3xl bg-slateCard/90 border border-slate-800 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-forgeAmber/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Portrait Stylisé Auteur */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl bg-gradient-to-br from-slateDark via-slate-900 to-void border-2 border-cyberCyan/50 p-1 shadow-cyan-glow mb-5 relative">
                <div className="w-full h-full rounded-xl bg-void flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 matrix-grid" />
                  <Feather className="w-10 h-10 text-forgeGold mb-2 relative z-10" aria-hidden="true" />
                  <span className="font-epic font-bold text-lg text-white tracking-wider relative z-10">QUINN G.</span>
                  <span className="font-mono text-[10px] text-cyberCyan mt-1 relative z-10">974 • LA RÉUNION</span>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forgeAmber/15 border border-forgeAmber/40 text-forgeGold font-mono text-xs">
                <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Lauréat Geekali 2025</span>
              </div>
            </div>

            {/* Biographie & Liens */}
            <div className="lg:col-span-8">
              <span className="font-mono text-xs text-cyberCyan uppercase tracking-widest block mb-2">
                // ARCHITECTE DE L'UNIVERS
              </span>
              <h2 className="font-epic text-3xl sm:text-4xl font-bold text-white mb-4 scroll-overload-reactive">
                <InkCodeReveal text="Quinn G." durationMs={600} />
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                Romancier réunionnais né en 1988 et établi sur l'île de La Réunion (974), Quinn G. explore les
                frontières invisibles entre l'humain et la machine. Bercé par les récits et légendes de son île, la
                culture vidéoludique et les littératures de l'imaginaire, il conçoit{' '}
                <strong className="text-white">L'Héritage Anormal</strong> comme une œuvre totale mêlant romans, musique
                et narration visuelle.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Lauréat du <strong className="text-forgeGold">Grand Prix Geekali de l'Imaginaire 2025</strong>, il
                s'attache à déconstruire les codes classiques de la fantasy à travers des épopées fraternelles
                viscérales, où la survie et l'esprit critique sont les seules armes face aux algorithmes imposés.
              </p>

              {/* Liens Réseaux Sociaux */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-8">
                <a
                  href="https://www.instagram.com/quinn_.g/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-void border border-slate-800 hover:border-pink-500 text-slate-300 hover:text-white font-mono text-xs transition"
                >
                  <svg className="w-4 h-4 text-pink-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>

                <a
                  href="https://www.tiktok.com/@quinn_.g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-void border border-slate-800 hover:border-cyberCyan text-slate-300 hover:text-white font-mono text-xs transition"
                >
                  <svg className="w-4 h-4 text-cyberCyan shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>TikTok</span>
                </a>

                <a
                  href="https://www.threads.net/@quinn_.g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-void border border-slate-800 hover:border-white text-slate-300 hover:text-white font-mono text-xs transition"
                >
                  <svg className="w-4 h-4 text-white shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12a7 7 0 1 0-2.5 5.36" />
                    <path d="M15.5 11.5c0-2.2-1.4-3.5-3.5-3.5-2.2 0-3.5 1.5-3.5 3.7 0 2.3 1.4 3.8 3.7 3.8 1.6 0 2.9-.7 3.3-2.1" />
                    <path d="M15.5 8v5.2c0 1.4.8 2.3 2 2.3 1.3 0 2.2-1.1 2.2-3.5" />
                  </svg>
                  <span>Threads</span>
                </a>

                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-void border border-slate-800 hover:border-red-500 text-slate-300 hover:text-white font-mono text-xs transition"
                >
                  <svg className="w-4 h-4 text-red-500 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                  <span>YouTube</span>
                </a>

                <a
                  href="https://linktr.ee/Quinn.G"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-void border border-slate-800 hover:border-emerald-400 text-slate-300 hover:text-white font-mono text-xs transition"
                >
                  <Link2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Linktree</span>
                </a>
              </div>

              {/* Boutons Contact & Liste VIP */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={onOpenVip}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyberCyan to-blue-500 text-void font-bold text-sm shadow-cyan-glow hover:opacity-95 transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <MailOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Rejoindre la Liste d'Attente VIP (Précommandes)</span>
                </button>
                <a
                  href="mailto:goujonquentin@gmail.com"
                  className="px-6 py-3.5 rounded-xl bg-void border border-slate-700 hover:border-forgeGold text-slate-200 font-semibold text-sm transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-forgeGold shrink-0" aria-hidden="true" />
                  <span>Contacter l'Auteur / Presse</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
