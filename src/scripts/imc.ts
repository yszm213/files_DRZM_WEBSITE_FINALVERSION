// Calcul de l'IMC, repris de l'ancien script.js (seuils et messages identiques).

export type ResultatImc =
  | { ok: false; erreur: string }
  | { ok: true; imc: number; categorie: 'sous-poids' | 'normal' | 'surpoids' | 'obesite'; message: string };

export function calculerImc(poidsSaisi: string, tailleSaisie: string): ResultatImc {
  const poids = parseFloat(poidsSaisi.replace(',', '.'));
  let taille = parseFloat(tailleSaisie.replace(',', '.'));
  if (!poidsSaisi.trim() || !tailleSaisie.trim() || Number.isNaN(poids) || Number.isNaN(taille)) {
    return { ok: false, erreur: 'Veuillez renseigner votre poids et votre taille.' };
  }
  // Taille saisie en centimètres (ex : 175) : conversion en mètres
  if (taille > 3) taille = taille / 100;
  if (poids < 20 || poids > 400 || taille < 0.5 || taille > 2.6) {
    return { ok: false, erreur: 'Vérifiez les valeurs : poids en kg (ex : 75), taille en m ou en cm (ex : 1,75 ou 175).' };
  }
  const imc = Math.round((poids / (taille * taille)) * 10) / 10;
  const debut = `Votre IMC est de ${imc.toLocaleString('fr-FR')}.`;
  if (imc < 18.5) return { ok: true, imc, categorie: 'sous-poids', message: `${debut} Vous êtes en situation de sous-poids.` };
  if (imc <= 24.9) return { ok: true, imc, categorie: 'normal', message: `${debut} Vous avez une corpulence normale. Continuez à prendre soin de votre cœur !` };
  if (imc <= 29.9) return { ok: true, imc, categorie: 'surpoids', message: `${debut} Vous êtes en surpoids. Une activité physique régulière est recommandée.` };
  return { ok: true, imc, categorie: 'obesite', message: `${debut} Vous êtes en situation d'obésité. Un suivi médical régulier est fortement conseillé.` };
}
