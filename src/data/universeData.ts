import { publicAsset } from '../utils/assetUrl';

export type BookStatus = 'termine' | 'encours' | 'projet';
export type ExcerptKey = 'tome1' | 'tome2';
export type OstCategory = 'all' | 'freres' | 'rebellion' | 'auteur';

export interface BookItem {
  id: string;
  romanNum: string;
  shortTitle: string;
  fullTitle: string;
  status: BookStatus;
  statusLabel: string;
  metaRight: string;
  synopsis: string;
  matrixLog: string;
  tropes: string[];
  excerptKey?: ExcerptKey;
  progressPercent?: number;
  accent: 'cyan' | 'amber' | 'purple' | 'slate';
}

export interface CharacterStat {
  label: string;
  value: number;
  barClass: string;
}

export interface CharacterItem {
  id: string;
  name: string;
  age: string;
  role: string;
  weapon: string;
  iconKey: 'shield' | 'microchip' | 'eye' | 'swords' | 'hammer';
  accentTextClass: string;
  borderColorClass: string;
  quote: string;
  bio: string;
  stats: CharacterStat[];
  spoiler: string;
}

export interface LocationItem {
  id: string;
  title: string;
  tag: string;
  tagClass: string;
  iconKey: 'house' | 'cube' | 'castle' | 'mountain' | 'server';
  iconBoxClass: string;
  hoverBorderClass: string;
  description: string;
  matrixLog: string;
  wide?: boolean;
}

export interface SystemLaw {
  id: string;
  code: string;
  codeClass: string;
  title: string;
  description: string;
}

export interface OstTrack {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  style: string;
  inspiration: string;
  category: Exclude<OstCategory, 'all'>;
  duration: string;
  audioUrl?: string;
  audioFileName?: string;
  baseFreq: number;
  chord: number[];
  tempo: number;
  pulseType: OscillatorType;
  padType: OscillatorType;
  lyrics: string;
  context: string;
}

export interface ExcerptData {
  badge: string;
  title: string;
  paragraphs: string[];
}

export const BOOKS_DATA: BookItem[] = [
  {
    id: 'livre-1',
    romanNum: 'LIVRE I',
    shortTitle: "L'Éveil des Anormaux",
    fullTitle: "Livre I : L'Éveil des Anormaux",
    status: 'termine',
    statusLabel: 'Terminé / Exemplaires Auteur',
    metaRight: '~74 000 mots',
    synopsis:
      "Dans le village boueux d'Aethel, Ayden (18 ans) et son frère Arthur (17 ans) déclenchent par accident un mystérieux Cube noir. Aspirés à travers une Fissure, ils atterrissent en Arcadia : un monde brutal où la magie cache une simulation informatique défaillante.",
    matrixLog:
      "[LOG_01] Point d'entrée : Grange d'Aethel. Découverte du choc osmotique et forge de l'Anomalie avec Thorgrim.",
    tropes: ['Fraternité', 'Survie Grimdark', 'Hack & Thermodynamique', 'Sans Romance'],
    excerptKey: 'tome1',
    accent: 'cyan',
  },
  {
    id: 'livre-2',
    romanNum: 'LIVRE II',
    shortTitle: "Le Chemin de l'Épée",
    fullTitle: "Livre II : Le Chemin de l'Épée",
    status: 'termine',
    statusLabel: 'Terminé / Révision',
    metaRight: 'Manuscrit complet',
    synopsis:
      "Alors que le système vacille et que l'extinction d'Arcadia menace, Ayden et Arthur doivent affronter les conséquences de leur éveil, l'ombre de l'Académie et les sentinelles implacables de la Matrice.",
    matrixLog:
      "[LOG_02] Escalade des protocoles correctifs. Surveillance accrue par l'entité VAELEN.",
    tropes: ['Académie & Arcanes', 'Sentinelles', 'Maîtrise Martiale'],
    excerptKey: 'tome2',
    accent: 'amber',
  },
  {
    id: 'livre-3',
    romanNum: 'LIVRE III',
    shortTitle: "Le Cœur de l'Anomalie",
    fullTitle: "Livre III : Le Cœur de l'Anomalie",
    status: 'encours',
    statusLabel: "En cours d'écriture",
    metaRight: 'Acte III',
    synopsis:
      "Au plus près du Nexus et des secrets enfouis des Créateurs, la frontière entre chair et algorithme s'effondre. Combien d'humanité reste-t-il lorsque le code réécrit jusqu'aux souvenirs ?",
    matrixLog:
      "[LOG_03] Accès noyau Nexus imminent. Instabilité critique de la mémoire vive d'Arcadia.",
    tropes: ['Noyau du Nexus', 'Origine des Créateurs', 'Mutation'],
    progressPercent: 55,
    accent: 'purple',
  },
  {
    id: 'livre-4',
    romanNum: 'LIVRE IV',
    shortTitle: 'La Terre de Cendres',
    fullTitle: 'Livre IV : La Terre de Cendres',
    status: 'projet',
    statusLabel: 'En projet / Architecture',
    metaRight: 'Climax Final',
    synopsis:
      "L'ultime confrontation pour réécrire les règles d'un monde en ruines. Lorsque le grand reboot menace d'effacer chaque âme d'Arcadia, quel prix faudra-t-il payer pour bâtir un monde réel ?",
    matrixLog:
      '[LOG_04] Protocole REBOOT_ALL en attente. Dernière ligne de défense des Anormaux.',
    tropes: ['Grand Reboot', 'Rédemption & Sacrifice', 'Nouveau Monde'],
    accent: 'slate',
  },
];

export const CHARACTERS_DATA: CharacterItem[] = [
  {
    id: 'ayden',
    name: 'Ayden',
    age: '18 ans',
    role: 'Le Bouclier • Frère Aîné',
    weapon: "« L'Anomalie » (Épée lourde et tordue)",
    iconKey: 'shield',
    accentTextClass: 'text-forgeGold',
    borderColorClass: 'border-forgeAmber/50',
    quote:
      "« Elle est moche. Elle est tordue. Mais elle est à nous — et tant que je tiens debout, personne ne touchera à mon frère. »",
    bio: "Carrure massive forgée par le labeur et la boue d'Aethel, Ayden agit par instinct de survie et loyauté viscérale envers Arthur. Là où d'autres cherchent à comprendre les lois d'Arcadia, lui encaisse les chocs et fend les obstacles avec une force cinétique brute.",
    stats: [
      { label: 'Force Cinétique', value: 94, barClass: 'bg-forgeGold' },
      { label: 'Endurance & Survie', value: 96, barClass: 'bg-forgeGold' },
      { label: 'Maîtrise du Code', value: 18, barClass: 'bg-cyberCyan' },
    ],
    spoiler:
      "CLASSIFICATION SYSTÈME : Anomalie Physique #01. Sa résistance hors-norme aux dégâts de gel spectral et son lien avec l'épée forgée par induction perturbent les calculs d'impact du serveur.",
  },
  {
    id: 'arthur',
    name: 'Arthur',
    age: '17 ans',
    role: "L'Analyste • Frère Cadet",
    weapon: 'Mécanique, Chimie & Thermodynamique',
    iconKey: 'microchip',
    accentTextClass: 'text-cyberCyan',
    borderColorClass: 'border-cyberCyan/50',
    quote:
      "« Ce n'est pas de la magie, Ayden... C'est du code. Et tout programme possède une faille qu'on peut exploiter. »",
    bio: "Frêle, cerné, mais doté d'un esprit analytique hors du commun. Arthur observe le monde comme un assemblage d'engrenages et d'équations. Après un choc osmotique révélateur, il perce l'illusion d'Arcadia et apprend à pirater la matière.",
    stats: [
      { label: 'Force Cinétique', value: 28, barClass: 'bg-forgeGold' },
      { label: 'Analyse & Ingénierie', value: 98, barClass: 'bg-cyberCyan' },
      { label: 'Corruption Numérique', value: 65, barClass: 'bg-glitchPurple' },
    ],
    spoiler:
      "CLASSIFICATION SYSTÈME : Anomalie Cognitive de Type Omega. Son bras gauche subit une réécriture progressive en code binaire bleu-violet, lui permettant d'interagir directement avec le Maillage.",
  },
  {
    id: 'vaelen',
    name: 'Maître Vaelen',
    age: 'Inconnu',
    role: "L'Archimage • Agent Correcteur",
    weapon: 'Scripts Arcaniques & Contrôle Spatial',
    iconKey: 'eye',
    accentTextClass: 'text-glitchPurple',
    borderColorClass: 'border-glitchPurple/50',
    quote:
      "« Une erreur non corrigée finit toujours par corrompre l'ensemble de l'architecture. Vous serez effacés. »",
    bio: "Figure austère vêtue d'une robe grise au sein de l'Académie, Vaelen traque sans relâche toute perturbation de l'ordre établi. Froid, méthodique et implacable, il considère les deux frères comme une menace existentielle pour la stabilité d'Arcadia.",
    stats: [
      { label: 'Autorité Système', value: 92, barClass: 'bg-glitchPurple' },
      { label: 'Contrôle Arcanique', value: 95, barClass: 'bg-cyberCyan' },
      { label: 'Empathie', value: 5, barClass: 'bg-dangerRed' },
    ],
    spoiler:
      "CLASSIFICATION SYSTÈME : Sous-routine de Maintenance Supérieure. Il dispose d'accès administrateur partiels pour isoler et purger les secteurs contaminés par les Anormaux.",
  },
  {
    id: 'lysandra',
    name: 'Lysandra',
    age: 'Inconnu',
    role: 'La Chasseuse • Programme Anti-Virus',
    weapon: 'Dagues Jumelles & Traque Furtive',
    iconKey: 'swords',
    accentTextClass: 'text-dangerRed',
    borderColorClass: 'border-dangerRed/50',
    quote:
      "« J'ai hâte de voir combien de temps ces deux rats de surface tiendront avant que le froid ne les achève. »",
    bio: "Prédatrice agile et redoutable opérant dans l'ombre. Envoyée sur les traces d'Ayden et Arthur jusqu'aux pentes glacées des Hauts-Pics de Kael, elle transforme chaque traque en un jeu mortel.",
    stats: [
      { label: 'Vélocité & Létalité', value: 95, barClass: 'bg-dangerRed' },
      { label: 'Furtivité', value: 91, barClass: 'bg-glitchPurple' },
      { label: 'Endurance', value: 84, barClass: 'bg-forgeGold' },
    ],
    spoiler:
      "CLASSIFICATION SYSTÈME : Exécutable Anti-Virus Autonome. Programmée pour neutraliser les anomalies virales avant qu'elles n'atteignent le périmètre du Nexus.",
  },
  {
    id: 'thorgrim',
    name: 'Thorgrim',
    age: '142 ans',
    role: 'Le Forgeron Nain de Porte-Croisée',
    weapon: 'Marteau de Forge & Métallurgie',
    iconKey: 'hammer',
    accentTextClass: 'text-forgeGold',
    borderColorClass: 'border-forgeAmber/50',
    quote:
      "« Le métal ne ment jamais, gamin. Si ta lame est tordue, c'est peut-être parce que ce monde l'est encore plus. »",
    bio: "Maître artisan bourru de Porte-Croisée. Intrigué par les théories d'Arthur sur la chaleur et l'induction, il accepte de collaborer avec les deux frères pour forger une arme capable de briser les règles du système.",
    stats: [
      { label: 'Maîtrise de Forge', value: 99, barClass: 'bg-forgeGold' },
      { label: 'Force Brute', value: 88, barClass: 'bg-forgeGold' },
      { label: "Ouverture d'esprit", value: 78, barClass: 'bg-cyberCyan' },
    ],
    spoiler:
      "CLASSIFICATION SYSTÈME : PNJ Artisan de Rang Maître dont les paramètres ont été débloqués grâce aux procédés métallurgiques hors-script introduits par Arthur.",
  },
];

export const LOCATIONS_DATA: LocationItem[] = [
  {
    id: 'grange-aethel',
    title: "La Grange d'Aethel",
    tag: 'SECTEUR 00 // ORIGINE',
    tagClass: 'text-slate-400 bg-void',
    iconKey: 'house',
    iconBoxClass: 'bg-forgeAmber/15 border-forgeAmber/40 text-forgeGold',
    hoverBorderClass: 'hover:border-forgeAmber/50',
    description:
      "Un village misérable et boueux battu par des pluies glaciales. C'est dans cet atelier saturé de graisse et de limaille de fer qu'Ayden et Arthur vivent sans horizon, jusqu'au soir où tout bascule.",
    matrixLog:
      "[NODE_AETHEL] Point d'ancrage initial avant l'ouverture de la Fissure spatiale.",
  },
  {
    id: 'cube-noir',
    title: 'Le Cube Noir',
    tag: "ARTEFACT // CLÉ D'ACCÈS",
    tagClass: 'text-cyberCyan bg-void',
    iconKey: 'cube',
    iconBoxClass: 'bg-cyberCyan/15 border-cyberCyan/40 text-cyberCyan',
    hoverBorderClass: 'hover:border-cyberCyan/60',
    description:
      "Seul héritage laissé par Elias, le père disparu des deux frères. Un bloc de métal sombre gravé de sillons géométriques qui, percuté par un automate de laiton, déchire le tissu de la réalité.",
    matrixLog:
      "[KEY_HASH] Terminal physique d'authentification force-brut vers la simulation Arcadia.",
  },
  {
    id: 'porte-croisee',
    title: 'Porte-Croisée & La Guilde',
    tag: 'ZONE HUB // GUILDE',
    tagClass: 'text-slate-400 bg-void',
    iconKey: 'castle',
    iconBoxClass: 'bg-forgeAmber/15 border-forgeAmber/40 text-forgeGold',
    hoverBorderClass: 'hover:border-forgeAmber/50',
    description:
      "Cité crasseuse et impitoyable peuplée d'humains, d'elfes arrogants et de nains artisans. Ayden et Arthur y débutent tout en bas de l'échelle, méprisés sous le sobriquet de « Rats de Surface ».",
    matrixLog:
      '[HUB_01] Gestionnaire de quêtes et contrats automatisés pour les entités locales.',
  },
  {
    id: 'hauts-pics-kael',
    title: 'Les Hauts-Pics de Kael',
    tag: 'ZONE EXTRÊME // ALTITUDE',
    tagClass: 'text-glitchPurple bg-void',
    iconKey: 'mountain',
    iconBoxClass: 'bg-glitchPurple/15 border-glitchPurple/40 text-glitchPurple',
    hoverBorderClass: 'hover:border-glitchPurple/50',
    description:
      "Une chaîne montagneuse glaciale balayée par des tempêtes mortelles et gardée par d'antiques golems mécaniques. Le seul passage terrestre menant au toit du monde.",
    matrixLog:
      "[FIREWALL_PHYS] Barrière climatique générée pour empêcher l'accès au noyau serveur.",
  },
  {
    id: 'nexus',
    title: 'Le Nexus',
    tag: 'ACCÈS RESTREINT // NOYAU CENTRAL',
    tagClass: 'text-dangerRed bg-void border border-dangerRed/40',
    iconKey: 'server',
    iconBoxClass: 'bg-cyberCyan/15 border-cyberCyan/40 text-cyberCyan',
    hoverBorderClass: 'hover:border-cyberCyan/60',
    description:
      "Pour les habitants d'Arcadia, un sanctuaire mythique surplombant les nuages. En réalité : la salle des serveurs titanesque qui maintient l'illusion en vie — un cœur mécanique et numérique en train de s'effondrer ligne après ligne.",
    matrixLog:
      "[ROOT_ACCESS] Mainframe principal d'Arcadia. État : Surchauffe et fragmentation des secteurs.",
    wide: true,
  },
];

export const SYSTEM_LAWS: SystemLaw[] = [
  {
    id: 'loi-1',
    code: '01 // LA MAGIE EST UNE INTERFACE',
    codeClass: 'text-cyberCyan',
    title: 'Incantations = Lignes de Code',
    description:
      "Dans Arcadia, le « mana » n'est pas une énergie divine. C'est une allocation de mémoire vive. Les mages récitent des formules préprogrammées sans comprendre qu'ils exécutent simplement des scripts anciens.",
  },
  {
    id: 'loi-2',
    code: '02 // PHYSIQUE & THERMODYNAMIQUE',
    codeClass: 'text-forgeGold',
    title: 'Pirater la Matière Brute',
    description:
      "Arthur exploite la chimie, l'induction et les lois physiques pour contourner les routines d'Arcadia : le sel isole les infections parasitaires et la chaleur dérègle les processus locaux.",
  },
  {
    id: 'loi-3',
    code: "03 // COÛT DE L'ANOMALIE",
    codeClass: 'text-glitchPurple',
    title: 'Surcharge & Antivirus',
    description:
      "Forcer le code source épuise la chair et expose les deux frères aux agents de maintenance et programmes antivirus qui tentent de purger les entités non conformes.",
  },
];

export const OST_TRACKS: OstTrack[] = [
  {
    id: 'heritage-anormal-officiel',
    num: '01',
    title: "L'Héritage Anormal",
    subtitle: "Hymne Officiel de la Saga • De la Grange d'Aethel au Réveil",
    style: 'Metal Industriel / Rock Narratif Épique',
    inspiration: 'Guitares Saturées, Narration Sombre & Chœur Héroïque',
    category: 'rebellion',
    duration: '05:38',
    audioUrl: publicAsset('assets/aistudio/Heritage_Anormal_22f80264.mp3'),
    audioFileName: 'Heritage_Anormal.mp3',
    baseFreq: 65.41,
    chord: [130.81, 155.56, 196.0, 233.08],
    tempo: 420,
    pulseType: 'sawtooth',
    padType: 'triangle',
    lyrics:
      "« La magie n'est qu'un bug ! Le monde est un code ! Sous les cieux de mensonge, le système s'érode... Deux frères anomalies face à l'éradication. Fin du programme. Bonjour la réalité. »",
    context:
      "L'épopée musicale intégrale de la saga : de l'activation du Cube noir dans la grange d'Aethel jusqu'aux pièges d'Arcadia, Vaelen, Lysandra, Karak-Nul et le réveil brutal hors de la simulation.",
  },
  {
    id: 'gardien-de-glace',
    num: '02',
    title: 'Gardien de Glace',
    subtitle: "Combat de l'Auteur • Rébellion face aux Gardiens de l'Édition",
    style: 'Rap Rock / Folk Celtique & Électro',
    inspiration: 'Rap Narratif, Cornemuse Celtique & Guitare Électrique',
    category: 'auteur',
    duration: '04:14',
    audioUrl: publicAsset('assets/aistudio/Gardien_de_Glace_584c0ab2.mp3'),
    audioFileName: 'Gardien_de_Glace.mp3',
    baseFreq: 73.42,
    chord: [146.83, 174.61, 220.0, 261.63],
    tempo: 430,
    pulseType: 'sawtooth',
    padType: 'sine',
    lyrics:
      "« On m'a dit : l'édition est un gardien de glace, une lettre de refus et tes rêves on les efface. Mais je porte l'Anomalie, l'épée de ma volonté : s'ils ne veulent pas de ma magie, je vais la reprogrammer ! »",
    context:
      "Un manifeste incandescent où l'auteur défie les portes closes de l'édition en convoquant Arthur, Ayden, Vaelen et l'épée de l'Anomalie : le code source de son histoire lui appartient.",
  },
  {
    id: 'anomalie-du-code',
    num: '03',
    title: "L'Anomalie du Code",
    subtitle: 'Arcadia & La Matrice • Point de vue Fraternel',
    style: 'Metal Industriel / Synthwave & Orchestre Sombre',
    inspiration: 'Orchestre Sombre, Guitares Saturées & Synthwave Cyberpunk',
    category: 'rebellion',
    duration: '04:40',
    audioUrl: publicAsset('assets/aistudio/L_Anomalie_du_Code_f96dae9b.mp3'),
    audioFileName: 'L_Anomalie_du_Code.mp3',
    baseFreq: 65.41,
    chord: [130.81, 155.56, 196.0, 233.08],
    tempo: 460,
    pulseType: 'sawtooth',
    padType: 'triangle',
    lyrics:
      "« La magie n'est qu'un bug, le mana n'est qu'un code ! Sous les forêts de givre, la matrice s'érode. Frères de sang dans un monde d'erreurs et d'acier, nous sommes l'anomalie que la machine veut purger ! »",
    context:
      "Plonge au cœur d'Arcadia : un monde de rouages et de pixels où Ayden lève le fer, Arthur pirate les équations au sel et au soufre, et les deux frères foncent vers le Nexus pour briser le programme.",
  },
  {
    id: 'l-anomalie',
    num: '04',
    title: "L'Anomalie",
    subtitle: "Point de vue d'Arthur • Anomalie Cognitive de Type Oméga",
    style: 'Cyberpunk Électro / Industriel & Darksynth',
    inspiration: 'Darksynth Agressif, Voix Vocodée & Basses Glitch',
    category: 'freres',
    duration: '04:35',
    audioUrl: publicAsset('assets/aistudio/L_Anomalie_29294021.mp3'),
    audioFileName: 'L_Anomalie.mp3',
    baseFreq: 55.0,
    chord: [110.0, 130.81, 164.81, 196.0],
    tempo: 360,
    pulseType: 'sawtooth',
    padType: 'square',
    lyrics:
      "« Je pirate la matrice ! Je force la connexion ! Pas de magie, juste de la pure thermodynamique en action ! Ayden, tu es ma constante, je serai ton armure de code... Fichier Arthur corrompu. Fin du programme. »",
    context:
      "Point de vue d'Arthur face à la corruption de son bras gauche et aux saignements noirs : l'analyste bascule en Anomalie de Type Oméga pour hacker la simulation, braver le mur de formatage et protéger Ayden.",
  },
  {
    id: 'l-auteur-hantise',
    num: '05',
    title: "L'Auteur Hantisé",
    subtitle: "Point de vue de l'Auteur • Entre l'Encre, la Cendre et la Fiction",
    style: 'Metal Symphonique / Rock Gothique & Orchestral',
    inspiration: 'Piano Hanté, Chœurs Épiques, Cordes & Guitares Saturées',
    category: 'auteur',
    duration: '04:48',
    audioUrl: publicAsset('assets/aistudio/L_Auteur_Hantise__82bec71c.mp3'),
    audioFileName: 'L_Auteur_Hantise.mp3',
    baseFreq: 58.27,
    chord: [116.54, 138.59, 174.61, 220.0],
    tempo: 460,
    pulseType: 'sawtooth',
    padType: 'triangle',
    lyrics:
      "« Perdu dans l'encre et le code du réel, où s'arrête la page, où commence le ciel ? J'ai bâti des monstres, forgé leur destin, mais leurs mains d'acier ont saisi la mienne... Ce soir la fiction dévore le matin. »",
    context:
      "Deux heures sonnent dans la pénombre : hanté par son propre grimoire, l'auteur sent la frontière s'effacer entre son bureau et son univers, jusqu'à ce que ses personnages prennent le pouvoir.",
  },
  {
    id: 'heritage-anormal-slam',
    num: '06',
    title: "L'Héritage Anormal (Allez viens)",
    subtitle: 'Invitation Poétique & Envers du Décor',
    style: 'Style Félix Radu — Allez viens / Slam Poétique',
    inspiration: 'Spoken Word, Guitare Acoustique, Piano & Chœur Émotionnel',
    category: 'auteur',
    duration: '03:48',
    audioUrl: publicAsset('assets/aistudio/L_He_ritage_Anormal_e6436cdf.mp3'),
    audioFileName: 'L_Heritage_Anormal.mp3',
    baseFreq: 69.3,
    chord: [138.59, 164.81, 207.65, 277.18],
    tempo: 580,
    pulseType: 'sine',
    padType: 'sine',
    lyrics:
      "« Alors viens voir ce que cache l'envers du décor ! Où les sorts sont des bugs et le mana de l'or mort ! C'est L'Héritage Anormal, une épopée de fer et de sang, où l'on pirate la matrice pour sauver le temps... »",
    context:
      "Une confidence intime de l'auteur qui guide l'auditeur d'Aethel jusqu'aux montagnes d'Arcadia, questionnant la frontière entre le script qu'on nous impose et la faille qu'on peut devenir.",
  },
  {
    id: 'le-code-et-le-sang',
    num: '07',
    title: 'Le Code et le Sang',
    subtitle: "Point de vue d'Ayden • Survie, Fraternité & Rage face au Système",
    style: 'Rock Électro / Cyberpunk & Hard Rock',
    inspiration: 'Synth-Rock Nervé, Guitares Solo & Chœurs Épiques',
    category: 'freres',
    duration: '03:52',
    audioUrl: publicAsset('assets/aistudio/Le_Code_et_le_Sang_9d8f7f80.mp3'),
    audioFileName: 'Le_Code_et_le_Sang.mp3',
    baseFreq: 65.41,
    chord: [130.81, 155.56, 196.0, 233.08],
    tempo: 410,
    pulseType: 'sawtooth',
    padType: 'triangle',
    lyrics:
      "« Concentre-toi sur le code, petit frère, je suis là ! C'est ma chair et mon sang qui protégeront tes pas. Pas de magie, juste de la physique et mon arme contre leur logique... »",
    context:
      "Portée par la voix d'Ayden face aux rats spectraux, au loup-glitch et aux traqueurs d'Arcadia : entre sel sur les plaies, sueur et acier, il protège Arthur pendant que son frère pirate les arcanes.",
  },
  {
    id: 'le-code-source',
    num: '08',
    title: 'Le Code Source',
    subtitle: "Manuel de Survie d'un Père à ses Fils • Transmission & Fraternité",
    style: 'Rap Narratif / Hip-Hop Celtique & Piano',
    inspiration: 'Flûte & Violon Celtiques, Piano Cinématique & Flow Engagé',
    category: 'auteur',
    duration: '03:36',
    audioUrl: publicAsset('assets/aistudio/Le_Code_Source_2f18a501.mp3'),
    audioFileName: 'Le_Code_Source.mp3',
    baseFreq: 61.74,
    chord: [123.47, 146.83, 185.0, 220.0],
    tempo: 460,
    pulseType: 'sine',
    padType: 'triangle',
    lyrics:
      "« Mes fils, ne laissez jamais le système vous effacer : l'un est l'épée, l'autre est l'esprit, ensemble il faut résister ! Trouvez le code source, mes garçons, et réécrivez l'histoire. »",
    context:
      "Message poignant de l'auteur à ses deux fils, Ayden et Arthur : ce livre n'est pas qu'une fiction, mais un manuel de survie rappelant la règle numéro un — on est une meute, on est le sang, on ne s'abandonne jamais.",
  },
  {
    id: 'mon-amour-est-le-code',
    num: '09',
    title: 'Mon amour est le code',
    subtitle: "Créateur & Création • L'Auteur face à Ayden & Arthur",
    style: 'Metal Symphonique / Opéra Rock Épique',
    inspiration: 'Violoncelle, Chœurs Symphoniques, Voix Soprano & Guitares Épiques',
    category: 'auteur',
    duration: '04:37',
    audioUrl: publicAsset('assets/aistudio/Mon_amour_est_le_code_0f40530c.mp3'),
    audioFileName: 'Mon_amour_est_le_code.mp3',
    baseFreq: 61.74,
    chord: [123.47, 155.56, 185.0, 233.08],
    tempo: 430,
    pulseType: 'sawtooth',
    padType: 'triangle',
    lyrics:
      "« La chair devient du code, la plume devient une lame ! À travers vos épreuves je purifie mon âme ! Créateur et création unis dans le combat : par le feu, par le sang, l'Anomalie survivra ! »",
    context:
      "Opéra rock symphonique reliant l'auteur devant sa page à ses deux fils, Ayden et Arthur, de la grange d'Aethel jusqu'au sommet d'Arcadia : quand la matrice s'effondre et que le code est réécrit, l'auteur pose sa plume et l'Anomalie vit.",
  },
  {
    id: 'sans-reperes',
    num: '10',
    title: 'Sans Repères',
    subtitle: "Duo Ayden & Arthur • De la Grange d'Aethel jusqu'au Nexus",
    style: 'Rap Rock / Piano Mélancolique & Refrain Puissant',
    inspiration: 'Piano Sombre, Flow Rap à Deux Voix & Refrain Rock Épique',
    category: 'freres',
    duration: '03:13',
    audioUrl: publicAsset('assets/aistudio/sans_reperes_54500282.mp3'),
    audioFileName: 'sans_reperes.mp3',
    baseFreq: 58.27,
    chord: [116.54, 146.83, 174.61],
    tempo: 560,
    pulseType: 'sine',
    padType: 'sawtooth',
    lyrics:
      "« On avance sans repères sous un ciel qui se déchire... La magie est un mensonge, la réalité s'efface. Il ne reste que nous deux quand la simulation casse ! »",
    context:
      "De la grange d'Aethel et l'oiseau de laiton jusqu'aux traques de la Guilde et de Vaelen : Ayden serre l'Anomalie pour protéger son frère tandis qu'Arthur pirate les arcanes malgré son bras corrompu et les saignements noirs.",
  },
  {
    id: 'the-anomaly-returns',
    num: '11',
    title: 'The Anomaly Returns',
    subtitle: 'Cri de Guerre Universel • Survie & Thermodynamique',
    style: 'Dark Nordic Folk Metal / Chant de Guerre Épique',
    inspiration: 'Percussions Tribales, Violon Nordique, Chœurs Guerriers & Solo Guitare',
    category: 'freres',
    duration: '04:31',
    audioUrl: publicAsset('assets/aistudio/The_Anomaly_Returns_ce9eb11b.mp3'),
    audioFileName: 'The_Anomaly_Returns.mp3',
    baseFreq: 61.74,
    chord: [123.47, 146.83, 185.0, 246.94],
    tempo: 440,
    pulseType: 'square',
    padType: 'sawtooth',
    lyrics:
      "« Hear the system crack, hear the old world fall! We are the Anomaly answering the call! Steel in our hands and bugs in our veins, we will hack the magic, we will break their chains! Oh, Arcadia is burning — the Anomaly is returning! »",
    context:
      "Version anglophone taillée pour porter la survie brute d'Ayden et Arthur face à Vaelen et au système : ni dieux ni magie féerique, seulement l'acier, la thermodynamique, le code et la fraternité jusqu'à la rupture de la simulation.",
  },
  {
    id: 'anomalie-seveille-western',
    num: '12',
    title: "Tire sur la gâchette (L'Anomalie s'éveille)",
    subtitle: "Cavale des Frères sur la Frontière d'Arcadia • Tome 1",
    style: 'Dark Country Rock / Outlaw Western',
    inspiration: 'Sifflement Western, Guitare Slide, Percussions Lourdes & Chœurs Outlaw',
    category: 'freres',
    duration: '04:51',
    audioUrl: publicAsset('assets/aistudio/Tire_sur_la_gachette_ea788b5e.mp3'),
    audioFileName: 'Tire_sur_la_gachette.mp3',
    baseFreq: 65.41,
    chord: [130.81, 155.56, 196.0, 220.0],
    tempo: 510,
    pulseType: 'triangle',
    padType: 'sawtooth',
    lyrics:
      "« Tire sur la gâchette ! L'Anomalie s'éveille ! Y'a pas d'or dans la mine, y'a du sang sous la veille ! Dans l'Héritage Anormal, la magie prend la fuite : deux frangins sur la piste, la machine les poursuit ! »",
    context:
      "Raconte le Tome 1 : L'Éveil des Anormaux comme une épopée de hors-la-loi traqués par Lysandra et Vaelen vers les pics gelés du Nexus — entre barre de fer, sel, chimie et poussière d'un serveur qui crève.",
  },
  {
    id: 'codex-anomalia',
    num: '13',
    title: 'Codex Anomalia (O Arcana Machina)',
    subtitle: "L'Illusion Sacrée & La Foi de l'Auteur",
    style: 'Style ERA / Chœurs Grégoriens & Électro',
    inspiration: "Inspiré d'ERA (« Ameno »), New Age & Synthwave",
    category: 'rebellion',
    duration: '03:45',
    baseFreq: 55.0,
    chord: [110.0, 130.81, 164.81, 220.0],
    tempo: 620,
    pulseType: 'triangle',
    padType: 'sine',
    lyrics:
      "« O Arcana... Machina... Codex Anomalia. Ils prient des dieux qui n'existent pas, alors que derrière le sacré bat le code d'une simulation en sursis. »",
    context:
      "Opposant la solennité d'un faux sacré aux basses électroniques, ce morceau incarne la dévotion de l'auteur à son univers et la révélation du code sous l'illusion divine.",
  },
  {
    id: 'laisse-moi-etre-la-faille',
    num: '14',
    title: "Laisse-moi être la faille / L'Anomalie",
    subtitle: 'Messages Cachés & Rébellion contre le Système',
    style: 'Style The Second Voice / Amapiano & Cyberpunk',
    inspiration: 'Inspiré de « Let Me Be », Log Drum & Transes',
    category: 'rebellion',
    duration: '03:06',
    baseFreq: 73.42,
    chord: [146.83, 174.61, 220.0, 261.63],
    tempo: 390,
    pulseType: 'sine',
    padType: 'triangle',
    lyrics:
      "« Laisse-moi être... Laisse-moi être l'anomalie ! Le mana c'est du code, le monde est factice : refusez l'algorithme qu'on a écrit pour vous et devenez la faille. »",
    context:
      "Un pont direct entre la Matrice d'Arcadia et notre quotidien : refuser les cases imposées, la routine et le destin tout tracé pour réécrire sa propre trajectoire.",
  },
  {
    id: 'se-noie-dans-la-matrice',
    num: '15',
    title: 'Se noie dans la matrice',
    subtitle: "Épreuve d'Arcadia, Vaelen & Lysandra",
    style: 'Style Linkin Park — The End / Nu-Metal & Alternatif',
    inspiration: 'Tension Sombre, Guitares Saturées & Rage Viscérale',
    category: 'freres',
    duration: '03:15',
    baseFreq: 51.91,
    chord: [103.83, 130.81, 155.56, 196.0],
    tempo: 370,
    pulseType: 'sawtooth',
    padType: 'square',
    lyrics:
      "« Et on se noie dans la matrice ! On n'est que des erreurs qu'on supprime... On monte vers le Nexus pour brûler leur programme et tout réinitialiser ! »",
    context:
      "Traduit l'oppression et la rage d'Ayden et Arthur face aux traqueurs, à l'antivirus Lysandra et à Maître Vaelen qui cherche à formater leurs esprits.",
  },
];

export const EXCERPTS_DATA: Record<ExcerptKey, ExcerptData> = {
  tome1: {
    badge: "LIVRE I : L'ÉVEIL DES ANORMAUX — PROLOGUE",
    title: 'Prologue : La Fissure dans le Réel',
    paragraphs: [
      "L'air dans la grange d'Aethel n'était pas seulement froid ; il était lourd, saturé d'une odeur de graisse rance, de limaille de fer et d'humidité glaciale. Dehors, la pluie battait les planches disjointes avec la régularité d'un glas.",
      "Penché sur son établi à la lueur vacillante d'une lampe à huile, Arthur ajustait d'un geste précis les minuscules engrenages d'un oiseau mécanique en laiton. À dix-sept ans, ses doigts portaient déjà les cicatrices de ses obsessions.",
      "La porte grinça. Ayden entra, massif, trempé jusqu'aux os, traînant avec lui la boue du village. Son regard se posa immédiatement sur le Cube noir posé au centre de la table — le seul héritage laissé par leur père Elias avant de sombrer dans la folie.",
      "« On pourrit ici, Art', souffla Ayden d'une voix rauque. Père disait que c'était une clé. » Lorsque le laiton de l'automate heurta les sillons gravés du métal noir, un claquement métallique déchira l'espace. Le sol se déroba, et la réalité se brisa comme du verre sur un gouffre de lumière bleutée.",
    ],
  },
  tome2: {
    badge: "LIVRE II : LE CHEMIN DE L'ÉPÉE — PROLOGUE",
    title: "Prologue : L'Ombre de l'Académie",
    paragraphs: [
      "Le bureau de Maître Vaelen était une forteresse de silence, où l'épais tapis de laine étouffait le moindre son et où les murs tapissés de grimoires anciens semblaient absorber la lumière.",
      "Des fioles de verre emplies de liquides irisés reposaient sur les étagères, reflétant la lueur pâle d'un cristal suspendu au plafond. Vaelen, toujours vêtu de sa robe grise austère, était penché sur une lourde table en chêne recouverte de cartes constellées de symboles arcaniques et de points lumineux.",
      "Ses doigts fins traçaient des trajectoires complexes, invisibles à l'œil non initié. Là où les mages voyaient des flux d'éther, Vaelen observait les pulsations d'une architecture en train de se fissurer — et deux signatures aberrantes qui refusaient de disparaître.",
    ],
  },
};
