export type DureeMois = 3 | 6 | 12

// Ordre attendu par l'API (/api/box-commande) : la 1ère offre du Studio est "decouverte",
// la 2e "epicurienne". Garder cet ordre dans le document boxPageOffres du Studio.
export const FORMULE_VALUES = ['decouverte', 'epicurienne'] as const
export type FormuleValue = (typeof FORMULE_VALUES)[number]

// Noms des formules : fixes, non modifiables dans le Studio. Même ordre que FORMULE_VALUES.
export const NOMS_OFFRES: string[] = ['Découverte', 'Épicurienne']

export const DUREES: { mois: DureeMois; label: string }[] = [
  { mois: 3, label: '3 mois' },
  { mois: 6, label: '6 mois' },
  { mois: 12, label: '12 mois' },
]

export type OffreBox = {
  image?: { asset?: { url: string } }
  description?: string
  detail?: string
  prix?: string
  prix3Mois?: number
  prix6Mois?: number
  prix12Mois?: number
}

// Valeurs affichées quand aucune offre n'est encore publiée dans le Studio (document boxPageOffres).
export const OFFRES_DEFAUT: OffreBox[] = [
  {
    description: "Des vins accessibles pour l'apéritif ou le repas",
    detail: '2 bouteilles par box',
    prix: 'À partir de 25€ par mois',
  },
  {
    description: 'Des vins haut de gamme étonnants et leurs recettes associées pour tester de nouveaux accords.',
    detail: '2 bouteilles par box',
    prix: 'À partir de 40€ par mois',
  },
]

function prixPourDuree(offre: OffreBox, duree: DureeMois): number | undefined {
  if (duree === 3) return offre.prix3Mois
  if (duree === 6) return offre.prix6Mois
  return offre.prix12Mois
}

// Affiche le prix dégressif renseigné dans le Studio pour cette durée, ou retombe
// sur le prix de base ("à partir de X€/mois") tant qu'il n'est pas renseigné.
export function prixAffiche(offre: OffreBox, duree: DureeMois): string {
  const prix = prixPourDuree(offre, duree)
  return prix != null ? `${prix}€/mois` : offre.prix ?? ''
}
