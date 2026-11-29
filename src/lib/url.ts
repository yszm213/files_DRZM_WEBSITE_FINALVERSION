// Préfixe les liens internes avec `base` (site servi sous un sous-dossier GitHub Pages).
export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

export const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/medecin/', label: 'Le médecin' },
  { href: '/cabinets/', label: 'Cabinets' },
  { href: '/consultation/', label: 'Consultation' },
  { href: '/glossaire/', label: 'Glossaire' },
  { href: '/prevention/', label: 'Prévention' },
  { href: '/contact/', label: 'Contact' },
];
