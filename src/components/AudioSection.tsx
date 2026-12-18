import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  Pause,
  Play,
  Quote,
  SkipBack,
  SkipForward,
  Upload,
  Volume2,
} from 'lucide-react';
import { OST_TRACKS, OstCategory, OstTrack } from '../data/universeData';
import { loadAllTrackAudios, saveTrackAudio } from '../utils/audioStorage';
import { InkCodeReveal } from './InkCodeReveal';
import { ScrollDecompileLayer } from './ScrollDecompileLayer';

const OST_FILTERS: { id: OstCategory; label: string }[] = [
  { id: 'all', label: `Toutes les pistes (${OST_TRACKS.length})` },
  { id: 'freres', label: 'Ayden & Arthur / Arcadie' },
  { id: 'rebellion', label: 'Faille, Code & Rébellion' },
  { id: 'auteur', label: "Voix de l'Auteur & Transmission" },
];

const TRACK_MATCH_KEYWORDS: Record<string, string[]> = {
  'heritage-anormal-officiel': ['heritage anormal', 'heritage_anormal'],
  'gardien-de-glace': ['gardien de glace', 'gardien_de_glace', 'gardien', 'glace'],
  'anomalie-du-code': ['anomalie du code', 'anomalie_du_code', 'code'],
  'l-anomalie': ['l anomalie', 'l_anomalie', 'anomalie omega'],
  'l-auteur-hantise': ['auteur hantise', 'auteur_hantise', 'hantise', 'hantisé'],
  'le-code-et-le-sang': ['le code et le sang', 'code et le sang', 'code_et_le_sang'],
  'le-code-source': ['le code source', 'code source', 'code_source'],
  'sans-reperes': ['sans reperes', 'sans repères', 'sans_reperes', 'reperes'],
  'codex-anomalia': ['codex', 'anomalia', 'arcana', 'machina', 'era'],
  'laisse-moi-etre-la-faille': ['faille', 'laisse-moi', 'laisse moi', 'second voice'],
  'the-anomaly-returns': ['returns', 'anomaly returns', 'valhalla', 'ironbull'],
  'heritage-anormal-slam': ['allez viens', 'slam', 'felix', 'radu'],
  'se-noie-dans-la-matrice': ['noie', 'matrice', 'linkin'],
  'anomalie-seveille-western': ['tire sur la gachette', 'tire_sur_la_gachette', 'gachette', 'gâchette', 'eveille', 'éveille', 'western', 'country'],
  'mon-amour-est-le-code': ['mon amour est le code', 'mon_amour_est_le_code', 'amour', 'poeme', 'poème'],
};

interface LoadedAudioEntry {
  url: string;
  fileName: string;
  isBundled?: boolean;
}

function resolveTrackAudio(
  track: OstTrack,
  customMap: Record<string, LoadedAudioEntry>,
): LoadedAudioEntry | null {
  const customEntry = customMap[track.id];
  if (customEntry) {
    return { ...customEntry, isBundled: false };
  }
  if (track.audioUrl) {
    return {
      url: track.audioUrl,
      fileName: track.audioFileName ?? `${track.title}.mp3`,
      isBundled: true,
    };
  }
  return null;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[_-]+/g, ' ');
}

function matchFileToTrackId(fileName: string, alreadyAssigned: Set<string>): string | null {
  const norm = normalizeText(fileName);

  // 1. Match explicit leading track number like "01", "1 -", "piste 12"
  const numMatch = norm.match(/(?:^|\b|piste\s*)0?(\d{1,2})\b/);
  if (numMatch) {
    const idx = Number(numMatch[1]) - 1;
    const candidate = OST_TRACKS[idx];
    if (candidate && !alreadyAssigned.has(candidate.id)) {
      return candidate.id;
    }
  }

  // 2. Match track keywords or title
  for (const track of OST_TRACKS) {
    if (alreadyAssigned.has(track.id)) continue;
    const keywords = TRACK_MATCH_KEYWORDS[track.id] ?? [];
    if (keywords.some((kw) => norm.includes(normalizeText(kw)))) {
      return track.id;
    }
    if (norm.includes(normalizeText(track.title))) {
      return track.id;
    }
  }

  // 3. Fallback: prefer first unassigned track without bundled audio, then any unassigned track
  const firstWithoutBundled = OST_TRACKS.find((track) => !alreadyAssigned.has(track.id) && !track.audioUrl);
  if (firstWithoutBundled) return firstWithoutBundled.id;

  const firstFree = OST_TRACKS.find((track) => !alreadyAssigned.has(track.id));
  return firstFree ? firstFree.id : null;
}

function parseDurationToSeconds(durStr: string): number {
  const parts = durStr.split(':').map(Number);
  return (parts[0] || 0) * 60 + (parts[1] || 0);
}

function formatSeconds(sec: number): string {
  const safeSec = Math.max(0, Math.floor(sec));
  const mins = String(Math.floor(safeSec / 60)).padStart(2, '0');
  const secs = String(safeSec % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function AudioSection() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState<OstCategory>('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSeconds, setCurrentSeconds] = useState(0);
  const [realDuration, setRealDuration] = useState<number | null>(null);
  const [volume, setVolume] = useState(65);
  const [customTracks, setCustomTracks] = useState<Record<string, LoadedAudioEntry>>({});
  const [importNotice, setImportNotice] = useState<string | null>(null);

  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const loadedAudioUrlRef = useRef<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<number | null>(null);
  const progressIntervalRef = useRef<number | null>(null);
  const volumeRef = useRef(0.65);
  const batchInputRef = useRef<HTMLInputElement | null>(null);
  const singleInputRef = useRef<HTMLInputElement | null>(null);
  const pendingTrackIdRef = useRef<string | null>(null);
  const objectUrlsRef = useRef<string[]>([]);

  const currentTrack = OST_TRACKS[currentTrackIndex];
  const activeAudioEntry = resolveTrackAudio(currentTrack, customTracks);
  const fallbackTotalSeconds = parseDurationToSeconds(currentTrack.duration);
  const totalSeconds = activeAudioEntry && realDuration ? realDuration : fallbackTotalSeconds;

  const stopSynth = useCallback(() => {
    if (synthIntervalRef.current !== null) {
      window.clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    if (progressIntervalRef.current !== null) {
      window.clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  }, []);

  const stopRealAudio = useCallback(() => {
    const audio = audioElementRef.current;
    if (audio) {
      audio.pause();
    }
  }, []);

  const startSynth = useCallback(
    (trackIdx: number) => {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextCtor();
      }
      if (audioCtxRef.current.state === 'suspended') {
        void audioCtxRef.current.resume();
      }

      stopSynth();

      const track = OST_TRACKS[trackIdx];
      const trackTotalSec = parseDurationToSeconds(track.duration);
      const stepDurationSec = track.tempo / 1000;
      let step = 0;

      const playStep = () => {
        const ctx = audioCtxRef.current;
        if (!ctx) return;

        const now = ctx.currentTime;
        const masterGain = volumeRef.current;

        const bassOsc = ctx.createOscillator();
        const bassGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        bassOsc.type = track.pulseType;
        const ratio = step % 4 === 3 ? 1.189 : 1.0;
        bassOsc.frequency.setValueAtTime(track.baseFreq * ratio, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(220 + (step % 3) * 110, now);

        bassGain.gain.setValueAtTime(Math.max(0.0001, 0.16 * masterGain), now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + stepDurationSec * 0.9);

        bassOsc.connect(filter);
        filter.connect(bassGain);
        bassGain.connect(ctx.destination);

        bassOsc.start(now);
        bassOsc.stop(now + stepDurationSec);

        const noteFreq = track.chord[step % track.chord.length] * (step % 8 >= 4 ? 1.5 : 1);
        const padOsc = ctx.createOscillator();
        const padGain = ctx.createGain();

        padOsc.type = track.padType;
        padOsc.frequency.setValueAtTime(noteFreq, now);

        padGain.gain.setValueAtTime(Math.max(0.0001, 0.075 * masterGain), now);
        padGain.gain.exponentialRampToValueAtTime(0.0008, now + stepDurationSec * 1.45);

        padOsc.connect(padGain);
        padGain.connect(ctx.destination);

        padOsc.start(now);
        padOsc.stop(now + stepDurationSec * 1.5);

        step += 1;
      };

      playStep();
      synthIntervalRef.current = window.setInterval(playStep, track.tempo);

      progressIntervalRef.current = window.setInterval(() => {
        setCurrentSeconds((prev) => (prev + 1 >= trackTotalSec ? 0 : prev + 1));
      }, 1000);
    },
    [stopSynth],
  );

  // Charger les fichiers audio précédemment importés depuis IndexedDB
  useEffect(() => {
    let cancelled = false;

    const hydrate = async () => {
      const saved = await loadAllTrackAudios();
      if (cancelled || saved.length === 0) return;

      const map: Record<string, LoadedAudioEntry> = {};
      for (const item of saved) {
        const url = URL.createObjectURL(item.blob);
        objectUrlsRef.current.push(url);
        map[item.trackId] = { url, fileName: item.fileName };
      }
      setCustomTracks(map);
    };

    void hydrate();

    return () => {
      cancelled = true;
      stopSynth();
      stopRealAudio();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
      objectUrlsRef.current = [];
    };
  }, [stopSynth, stopRealAudio]);

  // Synchroniser le volume de l'élément <audio>
  useEffect(() => {
    if (audioElementRef.current) {
      audioElementRef.current.volume = volume / 100;
    }
  }, [volume]);

  const playTrackByIndex = useCallback(
    (index: number, tracksMap: Record<string, LoadedAudioEntry>) => {
      const targetTrack = OST_TRACKS[index];
      const audioEntry = resolveTrackAudio(targetTrack, tracksMap);

      stopSynth();
      setCurrentTrackIndex(index);
      setCurrentSeconds(0);
      setRealDuration(null);

      const audioEl = audioElementRef.current;
      if (audioEntry && audioEl) {
        audioEl.src = audioEntry.url;
        loadedAudioUrlRef.current = audioEntry.url;
        audioEl.currentTime = 0;
        audioEl.volume = volumeRef.current;
        setIsPlaying(true);
        void audioEl.play().catch(() => {
          setIsPlaying(false);
        });
      } else {
        stopRealAudio();
        loadedAudioUrlRef.current = null;
        setIsPlaying(true);
        startSynth(index);
      }
    },
    [startSynth, stopRealAudio, stopSynth],
  );

  const handleTogglePlay = () => {
    const audioEl = audioElementRef.current;

    if (isPlaying) {
      stopSynth();
      stopRealAudio();
      setIsPlaying(false);
      return;
    }

    if (activeAudioEntry && audioEl) {
      stopSynth();
      if (loadedAudioUrlRef.current !== activeAudioEntry.url) {
        audioEl.src = activeAudioEntry.url;
        loadedAudioUrlRef.current = activeAudioEntry.url;
        if (currentSeconds > 0) {
          audioEl.currentTime = currentSeconds;
        }
      }
      audioEl.volume = volumeRef.current;
      setIsPlaying(true);
      void audioEl.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      stopRealAudio();
      loadedAudioUrlRef.current = null;
      setIsPlaying(true);
      startSynth(currentTrackIndex);
    }
  };

  const handleSelectTrack = (index: number) => {
    playTrackByIndex(index, customTracks);
  };

  const handleNextTrack = () => {
    playTrackByIndex((currentTrackIndex + 1) % OST_TRACKS.length, customTracks);
  };

  const handlePrevTrack = () => {
    playTrackByIndex((currentTrackIndex - 1 + OST_TRACKS.length) % OST_TRACKS.length, customTracks);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    volumeRef.current = val / 100;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const nextSec = ratio * totalSeconds;
    setCurrentSeconds(Math.floor(nextSec));
    if (activeAudioEntry && audioElementRef.current && loadedAudioUrlRef.current === activeAudioEntry.url) {
      audioElementRef.current.currentTime = nextSec;
    }
  };

  const handleBatchFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;

    const assignedIds = new Set<string>(Object.keys(customTracks));
    const updatedMap: Record<string, LoadedAudioEntry> = { ...customTracks };
    let matchedCount = 0;

    for (const file of files) {
      const targetId = matchFileToTrackId(file.name, assignedIds);
      if (!targetId) continue;

      await saveTrackAudio(targetId, file);
      const url = URL.createObjectURL(file);
      objectUrlsRef.current.push(url);
      updatedMap[targetId] = { url, fileName: file.name };
      assignedIds.add(targetId);
      matchedCount += 1;
    }

    setCustomTracks(updatedMap);
    setImportNotice(
      matchedCount === 1
        ? '1 piste audio importée et sauvegardée dans le lecteur.'
        : `${matchedCount} pistes audio importées et sauvegardées dans le lecteur.`,
    );

    if (updatedMap[currentTrack.id] && isPlaying) {
      playTrackByIndex(currentTrackIndex, updatedMap);
    }
  };

  const triggerSingleTrackUpload = (trackId: string) => {
    pendingTrackIdRef.current = trackId;
    singleInputRef.current?.click();
  };

  const handleSingleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetTrackId = pendingTrackIdRef.current;
    e.target.value = '';
    if (!file || !targetTrackId) return;

    await saveTrackAudio(targetTrackId, file);
    const url = URL.createObjectURL(file);
    objectUrlsRef.current.push(url);

    const updatedMap: Record<string, LoadedAudioEntry> = {
      ...customTracks,
      [targetTrackId]: { url, fileName: file.name },
    };
    setCustomTracks(updatedMap);

    const targetIndex = OST_TRACKS.findIndex((t) => t.id === targetTrackId);
    const targetTitle = OST_TRACKS[targetIndex]?.title ?? 'Piste';
    setImportNotice(`Audio « ${file.name} » associé à « ${targetTitle} ».`);

    if (targetIndex >= 0) {
      playTrackByIndex(targetIndex, updatedMap);
    }
  };

  const totalTracksCount = OST_TRACKS.length;
  const totalTracksLabel = String(totalTracksCount).padStart(2, '0');
  const loadedCount = OST_TRACKS.filter((track) => Boolean(customTracks[track.id] || track.audioUrl)).length;
  const progressPercent = totalSeconds > 0 ? Math.min(100, (currentSeconds / totalSeconds) * 100) : 0;

  const filteredPlaylist = OST_TRACKS.map((track, idx) => ({ track, idx })).filter(
    ({ track }) => activeFilter === 'all' || track.category === activeFilter,
  );

  return (
    <section
      id="musique"
      data-decompile-section
      className="py-20 bg-slateDark/70 border-y border-slate-800/80 relative overflow-x-clip"
    >
      <ScrollDecompileLayer variant="audio" tagLeft="AUDIO.FREQ // CLASS_1" tagRight="SIGNAL_DECODE" />
      {/* Élément audio HTML5 caché pour lire vos véritables morceaux */}
      <audio
        ref={audioElementRef}
        onTimeUpdate={(e) => setCurrentSeconds(Math.floor(e.currentTarget.currentTime))}
        onLoadedMetadata={(e) => {
          if (Number.isFinite(e.currentTarget.duration)) {
            setRealDuration(e.currentTarget.duration);
          }
        }}
        onEnded={() => handleNextTrack()}
      />

      {/* Inputs fichiers cachés (import multiple & individuel) */}
      <input
        ref={batchInputRef}
        type="file"
        accept="audio/*"
        multiple
        onChange={handleBatchFileImport}
        className="hidden"
      />
      <input
        ref={singleInputRef}
        type="file"
        accept="audio/*"
        onChange={handleSingleFileImport}
        className="hidden"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
          <div className="scroll-overload-reactive">
            <span className="font-mono text-xs text-cyberCyan uppercase tracking-widest block mb-2">
              // EXPÉRIENCE SONORE TRANSMÉDIA
            </span>
            <h2 className="font-epic text-3xl sm:text-4xl font-bold text-white">
              Archives Musicales{' '}
              <span className="text-glitchPurple">
                <InkCodeReveal text="L'Héritage Anormal" />
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Chaque piste reflète une facette de l'univers : points de vue d'Ayden et d'Arthur, rébellion contre la
              Matrice, transmission de père à fils, chants de guerre nordiques ou ballades de hors-la-loi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="font-mono text-xs text-slate-400 bg-slateCard px-3.5 py-2 rounded-lg border border-slate-800 inline-flex items-center gap-2 tabular-nums">
              <AudioLines className="w-4 h-4 text-cyberCyan shrink-0" aria-hidden="true" />
              <span>
                {loadedCount > 0
                  ? `${loadedCount}/${totalTracksCount} Musiques prêtes`
                  : `${totalTracksCount} Créations • Synthèse Audio`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => batchInputRef.current?.click()}
              className="px-3.5 py-2 rounded-lg bg-glitchPurple/20 hover:bg-glitchPurple text-glitchPurple hover:text-white border border-glitchPurple/60 font-mono text-xs font-bold transition cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Importer vos MP3 / WAV</span>
            </button>
          </div>
        </div>

        {importNotice && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-cyberCyan/10 border border-cyberCyan/40 font-mono text-xs text-cyberCyan flex items-center justify-between gap-4">
            <span>{importNotice}</span>
            <button
              type="button"
              onClick={() => setImportNotice(null)}
              className="text-slate-300 hover:text-white cursor-pointer"
            >
              Fermer
            </button>
          </div>
        )}

        {/* Filtres thématiques & de point de vue */}
        <div className="flex flex-wrap items-center gap-2 mb-8" role="group" aria-label="Filtrer les pistes musicales">
          {OST_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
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

        {/* Console Lecteur Audio Style Jeu Vidéo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Lecteur Principal (Gauche - 5 cols) */}
          <div className="lg:col-span-5">
            <div className="matrix-border rounded-2xl bg-gradient-to-b from-slateCard to-void border border-slate-800 p-6 shadow-2xl lg:sticky lg:top-24">
              {/* Pochette Dynamique & Égaliseur */}
              <div className="relative rounded-xl bg-void border border-slate-800 p-6 mb-5 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyberCyan/10 via-transparent to-glitchPurple/15 pointer-events-none" />

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-6">
                  <span className="font-mono text-xs text-cyberCyan bg-cyberCyan/10 px-2.5 py-1 rounded border border-cyberCyan/30 tabular-nums">
                    PISTE {currentTrack.num} / {totalTracksLabel}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      activeAudioEntry ? 'text-emerald-400' : 'text-forgeGold'
                    }`}
                  >
                    {activeAudioEntry
                      ? activeAudioEntry.isBundled
                        ? 'Audio officiel MP3'
                        : 'Audio importé'
                      : currentTrack.style}
                  </span>
                </div>

                {/* Visualiseur Égaliseur */}
                <div
                  className={`h-24 flex items-end justify-center gap-2 my-4 px-6 ${isPlaying ? 'eq-playing' : ''}`}
                  aria-hidden="true"
                >
                  <div className="eq-bar w-2.5 bg-cyberCyan rounded-t" style={{ height: '25%' }} />
                  <div className="eq-bar w-2.5 bg-glitchPurple rounded-t" style={{ height: '45%' }} />
                  <div className="eq-bar w-2.5 bg-cyberCyan rounded-t" style={{ height: '70%' }} />
                  <div className="eq-bar w-2.5 bg-forgeGold rounded-t" style={{ height: '35%' }} />
                  <div className="eq-bar w-2.5 bg-glitchPurple rounded-t" style={{ height: '60%' }} />
                  <div className="eq-bar w-2.5 bg-cyberCyan rounded-t" style={{ height: '30%' }} />
                </div>

                <div className="relative z-10 text-center mt-4">
                  <h3 className="font-epic text-xl font-bold text-white">{currentTrack.title}</h3>
                  <p className="font-mono text-xs text-slate-400 mt-1">{currentTrack.subtitle}</p>
                  <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-slateCard border border-slate-800 font-mono text-[10px] text-cyberCyan">
                    {activeAudioEntry
                      ? activeAudioEntry.isBundled
                        ? `MP3 Officiel • ${currentTrack.inspiration}`
                        : `Fichier : ${activeAudioEntry.fileName}`
                      : `Référence : ${currentTrack.inspiration}`}
                  </span>
                </div>
              </div>

              {/* Barre de progression */}
              <div className="mb-5">
                <div className="flex justify-between font-mono text-[11px] text-slate-400 mb-1.5 tabular-nums">
                  <span>{formatSeconds(currentSeconds)}</span>
                  <span>{formatSeconds(totalSeconds)}</span>
                </div>
                <div
                  className="w-full h-2.5 bg-void rounded-full overflow-hidden border border-slate-800 cursor-pointer"
                  onClick={handleSeek}
                  role="progressbar"
                  aria-label="Progression de la piste"
                  aria-valuemin={0}
                  aria-valuemax={Math.floor(totalSeconds)}
                  aria-valuenow={currentSeconds}
                >
                  <div
                    className="h-full bg-gradient-to-r from-cyberCyan to-glitchPurple transition-all duration-150"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Contrôles de lecture */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <button
                  type="button"
                  onClick={handlePrevTrack}
                  className="w-11 h-11 rounded-xl bg-slateCard hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-center transition cursor-pointer shrink-0"
                  title="Piste précédente"
                  aria-label="Piste précédente"
                >
                  <SkipBack className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="flex-1 h-12 rounded-xl bg-cyberCyan hover:bg-cyan-300 text-void font-bold text-sm tracking-wider uppercase shadow-cyan-glow flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {isPlaying
                      ? 'Pause'
                      : activeAudioEntry
                        ? 'Lire le morceau'
                        : "Lancer l'ambiance"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleNextTrack}
                  className="w-11 h-11 rounded-xl bg-slateCard hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-center transition cursor-pointer shrink-0"
                  title="Piste suivante"
                  aria-label="Piste suivante"
                >
                  <SkipForward className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Contrôle du volume */}
              <div className="flex items-center gap-3 bg-void/70 px-3.5 py-2.5 rounded-xl border border-slate-800 mb-5">
                <Volume2 className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  aria-label="Volume sonore"
                  className="w-full accent-cyberCyan cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
                <span className="font-mono text-[11px] text-slate-400 w-9 text-right tabular-nums">{volume}%</span>
              </div>

              {/* Paroles / Contexte narratif synchronisé */}
              <div className="p-4 rounded-xl bg-void border border-slate-800/90 space-y-2">
                <span className="font-mono text-[10px] text-glitchPurple uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Quote className="w-3 h-3" aria-hidden="true" />
                  <span>Paroles Clés & Contexte Narratif</span>
                </span>
                <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed">
                  <InkCodeReveal text={currentTrack.lyrics} retriggerKey={currentTrack.id} durationMs={700} />
                </p>
                <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/80">
                  {currentTrack.context}
                </p>
              </div>
            </div>
          </div>

          {/* Playlist complète des créations (Droite - 7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            {filteredPlaylist.map(({ track, idx }) => {
              const active = idx === currentTrackIndex;
              const trackAudio = resolveTrackAudio(track, customTracks);
              const hasRealAudio = Boolean(trackAudio);
              return (
                <div
                  key={track.id}
                  onClick={() => handleSelectTrack(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectTrack(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`w-full text-left matrix-border p-4 rounded-xl border transition cursor-pointer ${
                    active
                      ? 'bg-slateCard border-cyberCyan shadow-cyan-glow'
                      : 'bg-slateCard/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5 tabular-nums ${
                          active ? 'bg-cyberCyan text-void' : 'bg-void text-slate-400 border border-slate-800'
                        }`}
                      >
                        {active && isPlaying ? (
                          <Volume2 className="w-4 h-4 animate-pulse" aria-hidden="true" />
                        ) : (
                          track.num
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-epic font-bold text-sm sm:text-base text-white">{track.title}</h4>
                          <span className="px-2 py-0.5 rounded bg-void border border-slate-800 font-mono text-[10px] text-forgeGold">
                            {track.style}
                          </span>
                          {trackAudio && (
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 font-mono text-[10px] text-emerald-400">
                              {trackAudio.isBundled ? 'MP3 Officiel' : 'MP3/WAV'}
                            </span>
                          )}
                        </div>
                        <p className="font-mono text-xs text-cyberCyan/90 mt-1">{track.subtitle}</p>
                        <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{track.context}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0 tabular-nums">
                      <span className="font-mono text-xs text-slate-300">{track.duration}</span>
                      <span className={`font-mono text-[10px] ${active ? 'text-cyberCyan' : 'text-slate-500'}`}>
                        {active && isPlaying ? 'En écoute' : active ? 'Sélectionné' : 'Écouter'}
                      </span>
                      {!hasRealAudio && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            triggerSingleTrackUpload(track.id);
                          }}
                          className="mt-1 px-2 py-1 rounded bg-void hover:bg-slate-800 border border-slate-800 hover:border-cyberCyan/50 font-mono text-[10px] text-slate-400 hover:text-cyberCyan transition cursor-pointer inline-flex items-center gap-1"
                          title={`Importer un fichier audio pour ${track.title}`}
                        >
                          <Upload className="w-3 h-3" aria-hidden="true" />
                          <span>Audio</span>
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="hidden matrix-annotation font-mono text-[11px] text-cyberCyan bg-void/90 border border-cyberCyan/30 rounded p-2 mt-3">
                    [AUDIO_META] Style : {track.inspiration} • Piste {track.num}/{totalTracksLabel}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
