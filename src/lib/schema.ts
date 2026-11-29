// Données structurées schema.org (JSON-LD), générées depuis src/data/site.ts : rien d'inventé.
// Pas de coordonnées GPS ni d'avis. Jeudi à Pornic omis tant que l'heure de fin est « à confirmer ».
import { medecin, cabinets, secretariat, finJeudiMatinPornic, MAIIA_URL } from '../data/site';

export function schemaSite(siteUrl: string, imageUrl: string) {
  const id = (frag: string) => `${siteUrl}#${frag}`;
  const adresse = (c: (typeof cabinets)[number]) => ({
    '@type': 'PostalAddress',
    streetAddress: c.rue,
    postalCode: c.codePostal,
    addressLocality: c.ville,
    addressCountry: 'FR',
  });
  const horaires: Record<string, object[]> = {
    pornic: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Friday'], opens: '08:00', closes: '19:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '12:30' },
      ...(finJeudiMatinPornic
        ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '08:00', closes: finJeudiMatinPornic.replace('h', ':') }]
        : []),
    ],
    nantes: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '14:00', closes: '19:00' }],
  };
  const telephone = `+33${secretariat.telLien.replace('tel:0', '')}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': id('site'), url: siteUrl, name: `${medecin.nom}, cardiologue`, inLanguage: 'fr-FR' },
      {
        '@type': 'Physician',
        '@id': id('medecin'),
        name: medecin.nom,
        description: medecin.presentation[0],
        url: siteUrl,
        image: imageUrl,
        telephone,
        medicalSpecialty: 'https://schema.org/Cardiovascular',
        isAcceptingNewPatients: true,
        identifier: { '@type': 'PropertyValue', propertyID: 'RPPS', value: medecin.rpps },
        address: adresse(cabinets.find((c) => c.principal)!),
        location: cabinets.map((c) => ({ '@id': id(`cabinet-${c.id}`) })),
        potentialAction: { '@type': 'ReserveAction', target: MAIIA_URL, name: 'Prendre rendez-vous sur Maiia' },
      },
      ...cabinets.map((c) => ({
        '@type': 'MedicalClinic',
        '@id': id(`cabinet-${c.id}`),
        name: `${c.nom} – ${medecin.nom}`,
        address: adresse(c),
        telephone,
        medicalSpecialty: 'https://schema.org/Cardiovascular',
        openingHoursSpecification: horaires[c.id],
      })),
    ],
  };
}
