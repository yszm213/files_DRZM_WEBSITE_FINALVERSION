// Source unique du contenu, repris mot pour mot du site actuel (main @ 8a4c717).
// Ne rien inventer ici : toute info absente du site actuel est marquée À COMPLÉTER.

export const MAIIA_URL = 'https://www.maiia.com/cardiologue/44210-pornic/zmouli-safi-med';

// ======================= À COMPLÉTER PAR LE CABINET (voir A_COMPLETER.md) =======================
// Laisser `null` tant que l'info n'est pas connue : le site affiche alors un marqueur jaune.
// Une fois renseignée, l'info apparaît partout (pages, horaires, données Google) sans autre retouche.

// Heure de fin des consultations du jeudi matin à Pornic, au format '13h00'.
export const finJeudiMatinPornic: string | null = null;

// Mentions légales (page /mentions-legales/).
export const mentionsLegales: Record<
  'formeExercice' | 'adresse' | 'siret' | 'ordre' | 'email' | 'directeurPublication' | 'contactDonnees',
  string | null
> = {
  formeExercice: null, // ex. 'Exercice libéral' ou 'SELARL Cardiologie Zmouli'
  adresse: null, // adresse de l'éditeur, ex. '23 Boulevard de Linz, 44210 Pornic'
  siret: null, // 14 chiffres
  ordre: null, // conseil départemental et n° d'inscription, ex. 'Loire-Atlantique, n° 12345'
  email: null, // adresse e-mail de contact du site
  directeurPublication: null, // ex. 'Dr Safi Med Zmouli'
  contactDonnees: null, // e-mail ou adresse pour les demandes RGPD (accès, rectification, suppression)
};
// ================================================================================================

export const A_COMPLETER = 'À COMPLÉTER';
export const A_CONFIRMER = 'À CONFIRMER';
// Jeudi : le site d'origine dit « 08h00 – 19h00 (Nantes l'après-midi) » et « Nantes de 14h00 à 19h00 ».
// L'heure de fin du matin à Pornic n'y figure pas : on ne la devine pas (décision du 29/11/2026).
export const jeudiAConfirmer = finJeudiMatinPornic === null;
export const noteJeudi = finJeudiMatinPornic
  ? `Jeudi : Pornic de 08h00 à ${finJeudiMatinPornic}, puis Nantes de 14h00 à 19h00.`
  : 'Jeudi matin à Pornic : heure de fin non précisée. L’après-midi, consultations à Nantes de 14h00 à 19h00.';

export const medecin = {
  nom: 'Dr. Safi Med ZMOULI',
  nomComplet: 'Docteur Safi Med ZMOULI',
  specialite: 'Cardiologue & Maladies Vasculaires',
  rpps: '10100590727',
  presentation: [
    "Le Docteur Safi Med Zmouli vous accueille dans ses cabinets de Pornic et de Nantes. Spécialiste du cœur et de ses pathologies ainsi que des problèmes vasculaires, il assure la prévention, le diagnostic et le traitement des maladies cardiovasculaires.",
    "Il attache une importance particulière à l'écoute de ses patients et propose une prise en charge complète et personnalisée, appuyée par un plateau technique performant.",
  ],
  actes: [
    'Électrocardiogramme (ECG)',
    'Échocardiographie',
    'Holter rythmique et tensionnel',
    "Épreuve d'effort",
    "Suivi de l'hypertension artérielle",
    'Bilan cardiologique pré-opératoire',
  ],
  nouveauxPatients: 'Nouveaux patients acceptés',
};

export const accueil = {
  titre: 'Votre santé cardiovasculaire, notre priorité absolue.',
  intro:
    'Bienvenue sur le site du cabinet de cardiologie du Docteur Safi Med Zmouli. Nous vous accueillons sur nos sites de Pornic et de Nantes pour des bilans complets, un suivi personnalisé et des examens spécialisés de pointe.',
};

export const secretariat = {
  telAffiche: '02 40 82 27 57',
  telLien: 'tel:0240822757',
  texte: "Pour une urgence relative ou sans accès à internet, notre secrétariat est joignable au :",
};

export const rdv = {
  texte: 'La prise de rendez-vous se fait prioritairement en ligne via la plateforme sécurisée Maiia, disponible 24h/24 et 7j/7.',
};

export const urgence = {
  texte: 'Urgence cardiologique : En cas de douleur thoracique, appelez le 15.',
  tel: 'tel:15',
};

export type Cabinet = {
  id: 'pornic' | 'nantes';
  nom: string;
  principal: boolean;
  rue: string;
  codePostal: string;
  ville: string;
  note?: string;
  creneaux?: string;
};

export const cabinets: Cabinet[] = [
  {
    id: 'pornic',
    nom: 'Cabinet de Pornic',
    principal: true,
    rue: '23 Boulevard de Linz',
    codePostal: '44210',
    ville: 'Pornic',
    note: 'Parking gratuit à disposition à proximité immédiate.',
  },
  {
    id: 'nantes',
    nom: 'Cabinet de Nantes',
    principal: false,
    rue: '4 Rue Eric Tabarly',
    codePostal: '44200',
    ville: 'Nantes',
    creneaux: 'Consultations uniquement le jeudi de 14h00 à 19h00.',
  },
];

// jour : 0 = dimanche (convention Date.getDay()), comme data-jour sur le site actuel
export const horaires = [
  { jour: 1, nom: 'Lundi', heures: '08h00 – 19h00', lieu: 'Pornic' },
  { jour: 2, nom: 'Mardi', heures: '08h00 – 19h00', lieu: 'Pornic' },
  { jour: 3, nom: 'Mercredi', heures: '08h00 – 19h00', lieu: 'Pornic' },
  { jour: 4, nom: 'Jeudi', heures: '08h00 – 19h00', lieu: "Nantes l'après-midi" },
  { jour: 5, nom: 'Vendredi', heures: '08h00 – 19h00', lieu: 'Pornic' },
  { jour: 6, nom: 'Samedi', heures: '09h00 – 12h30', lieu: 'Pornic' },
  { jour: 0, nom: 'Dimanche', heures: 'Fermé', lieu: null },
] as const;

export const documentsAApporter = [
  'Votre Carte Vitale à jour et votre carte de mutuelle.',
  'Le courrier de votre médecin traitant (très important).',
  'Vos ordonnances de médicaments actuelles.',
  'Vos dernières prises de sang ou examens médicaux récents.',
];

export const faq = [
  {
    q: 'Faut-il être à jeun pour une consultation classique ?',
    r: "Non, il n'est pas nécessaire d'être à jeun pour un électrocardiogramme ou une échographie cardiaque. Vous pouvez manger et prendre vos médicaments habituels, sauf indication contraire de votre médecin.",
  },
  {
    q: "Comment s'habiller pour une épreuve d'effort ?",
    r: 'Prévoyez une tenue confortable (vêtements de sport, pantalon souple) et surtout des chaussures de sport (baskets) adaptées pour pédaler sur un vélo ergonomique.',
  },
  {
    q: 'Prenez-vous de nouveaux patients ?',
    r: 'Oui, le Dr Zmouli accepte les nouveaux patients, de préférence orientés par leur médecin traitant dans le cadre du parcours de soins coordonnés.',
  },
];

export const glossaire = [
  { terme: 'AVC', def: "Accident Vasculaire Cérébral : arrêt brutal de l'irrigation d'une partie du cerveau." },
  { terme: 'Ablation', def: 'Procédure pour détruire des tissus cardiaques causant des troubles du rythme.' },
  { terme: 'Anévrisme', def: "Dilatation anormale d'une artère pouvant entraîner une rupture." },
  { terme: 'Angine de poitrine', def: "Douleur thoracique liée à un manque d'oxygène du muscle cardiaque." },
  { terme: 'Arythmie', def: 'Dérèglement de la fréquence ou de la régularité des battements du cœur.' },
  { terme: 'Athérosclérose', def: 'Dépôt de plaques de graisse sur la paroi des artères.' },
  { terme: 'Bradycardie', def: 'Fréquence cardiaque trop lente (inférieure à 60 battements/minute).' },
  { terme: 'Cardiomyopathie', def: 'Maladie affaiblissant le muscle cardiaque.' },
  { terme: 'Coronarographie', def: 'Examen radiologique pour visualiser les artères coronaires.' },
  { terme: 'Défibrillateur', def: 'Appareil implanté ou externe pour traiter les arrêts cardiaques.' },
  { terme: 'ECG', def: "Électrocardiogramme : enregistrement de l'activité électrique du cœur." },
  { terme: 'Échocardiographie', def: 'Imagerie par ultrasons pour examiner la structure du cœur.' },
  { terme: 'Extrasystole', def: 'Contraction cardiaque prématurée perçue comme un battement supplémentaire.' },
  { terme: 'Fibrillation', def: 'Contraction rapide et désordonnée des fibres musculaires cardiaques.' },
  { terme: 'Holter', def: 'Enregistrement continu du rythme ou de la tension sur 24h ou 48h.' },
  { terme: 'Hypertension', def: 'Pression artérielle trop élevée de façon permanente.' },
  { terme: 'Infarctus', def: "Mort d'une partie du muscle cardiaque suite à l'obstruction d'une artère." },
  { terme: 'Insuffisance cardiaque', def: "Incapacité du cœur à pomper suffisamment de sang pour l'organisme." },
  { terme: 'Ischémie', def: "Diminution de l'apport de sang oxygéné vers un organe." },
  { terme: 'Pacemaker', def: 'Stimulateur cardiaque artificiel pour réguler le pouls.' },
  { terme: 'Péricardite', def: 'Inflammation de la membrane qui entoure le cœur.' },
  { terme: 'Souffle cardiaque', def: "Bruit anormal détecté à l'auscultation du cœur." },
  { terme: 'Stent', def: 'Petit ressort métallique inséré pour maintenir une artère ouverte.' },
  { terme: 'Syncope', def: 'Perte de connaissance brève liée à une baisse de perfusion du cerveau.' },
  { terme: 'Tachycardie', def: 'Fréquence cardiaque trop rapide (supérieure à 100 battements/minute).' },
  { terme: 'Thrombose', def: "Formation d'un caillot de sang dans un vaisseau." },
  { terme: 'Valvulopathie', def: 'Maladie touchant les valves du cœur.' },
];

export const imc = {
  intro: [
    'Le surpoids et l\'obésité sont des facteurs de risque majeurs pour les maladies cardiovasculaires.',
    "L'Indice de Masse Corporelle (IMC) est un indicateur simple pour évaluer votre corpulence.",
  ],
  avertissement: 'Résultat indicatif, ne remplace pas une consultation.',
};
