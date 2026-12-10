import { useEffect, useState } from 'react';
import { Check, UserCheck, X } from 'lucide-react';
import { EXCERPTS_DATA, ExcerptKey } from '../data/universeData';

interface ExcerptModalProps {
  excerptKey: ExcerptKey | null;
  onClose: () => void;
  onSwitchToVip: () => void;
}

export function ExcerptModal({ excerptKey, onClose, onSwitchToVip }: ExcerptModalProps) {
  useEffect(() => {
    if (!excerptKey) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [excerptKey, onClose]);

  if (!excerptKey) return null;

  const data = EXCERPTS_DATA[excerptKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="excerpt-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-slateDark border border-cyberCyan/40 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-cyan-glow overflow-hidden">
        {/* Header Modale */}
        <div className="px-6 py-4 bg-slateCard border-b border-slate-800 flex items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] text-cyberCyan uppercase tracking-widest block">
              {data.badge}
            </span>
            <h3 id="excerpt-modal-title" className="font-epic text-lg sm:text-xl font-bold text-white">
              {data.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'extrait"
            className="w-9 h-9 rounded-lg bg-void text-slate-400 hover:text-white flex items-center justify-center border border-slate-800 cursor-pointer shrink-0 transition"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Corps de lecture */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
          {data.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Footer Modale */}
        <div className="px-6 py-4 bg-slateCard border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-mono text-xs text-slate-400">Envie de lire la suite dès la sortie ?</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onSwitchToVip();
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-cyberCyan text-void font-bold text-xs uppercase tracking-wider hover:bg-cyan-300 transition cursor-pointer"
          >
            Rejoindre la Liste VIP
          </button>
        </div>
      </div>
    </div>
  );
}

interface VipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface VipRegistration {
  name: string;
  email: string;
}

export function VipModal({ isOpen, onClose }: VipModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState<VipRegistration | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(null);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) return;

    const record: VipRegistration = { name: trimmedName, email: trimmedEmail };
    try {
      window.localStorage.setItem('heritage_anormal_vip', JSON.stringify(record));
    } catch {
      // Ignore storage restrictions
    }
    setSubmitted(record);
    setName('');
    setEmail('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vip-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-slateDark border border-glitchPurple/50 rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-purple-glow relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fenêtre VIP"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-void text-slate-400 hover:text-white flex items-center justify-center border border-slate-800 cursor-pointer transition"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="w-12 h-12 rounded-xl bg-glitchPurple/20 border border-glitchPurple/50 flex items-center justify-center text-glitchPurple mb-4">
          <UserCheck className="w-6 h-6" aria-hidden="true" />
        </div>

        <span className="font-mono text-xs text-cyberCyan uppercase tracking-wider">PROTOCOLE D'ACCÈS ANTICIPÉ</span>
        <h3 id="vip-modal-title" className="font-epic text-2xl font-bold text-white mt-1 mb-2">
          Rejoignez les Anormaux
        </h3>
        <p className="text-sm text-slate-400 mb-6">
          Inscrivez-vous sur la liste VIP pour recevoir les chapitres inédits en avant-première et être averti dès
          l'ouverture des précommandes du <strong className="text-slate-200">Livre I : L'Éveil des Anormaux</strong>.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="vipName" className="block font-mono text-xs text-slate-300 mb-1.5">
                Identifiant / Prénom
              </label>
              <input
                type="text"
                id="vipName"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Alex"
                className="w-full px-4 py-3 rounded-xl bg-void border border-slate-700 focus:border-cyberCyan focus:outline-none text-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="vipEmail" className="block font-mono text-xs text-slate-300 mb-1.5">
                Adresse Email
              </label>
              <input
                type="email"
                id="vipEmail"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre.email@exemple.com"
                className="w-full px-4 py-3 rounded-xl bg-void border border-slate-700 focus:border-cyberCyan focus:outline-none text-white text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyberCyan to-glitchPurple text-void font-bold text-sm uppercase tracking-wider hover:opacity-95 transition shadow-cyan-glow cursor-pointer"
            >
              Valider l'Accès au Nexus
            </button>
          </form>
        ) : (
          <div className="text-center py-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>
            <h4 className="font-epic text-lg font-bold text-white">Connexion Établie !</h4>
            <p className="text-sm text-slate-300">
              Merci <strong className="text-cyberCyan">{submitted.name}</strong> ! L'adresse{' '}
              <span className="font-mono text-xs text-white">{submitted.email}</span> est désormais enregistrée sur la
              liste prioritaire de <em>L'Héritage Anormal</em>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-5 py-2 rounded-lg bg-slateCard border border-slate-700 text-xs font-mono text-cyberCyan hover:border-cyberCyan cursor-pointer transition"
            >
              Retourner sur Arcadia
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
