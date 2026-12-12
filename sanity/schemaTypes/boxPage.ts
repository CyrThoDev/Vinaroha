import { defineField, defineType } from 'sanity'
import { PackageIcon } from '@sanity/icons'

export const boxPageHeroSchema = defineType({
  name: 'boxPageHero',
  title: 'Page La Box — En-tête',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Sur-titre', type: 'string', description: 'Ex : Abonnement' }),
    defineField({ name: 'titre', title: 'Titre', type: 'string', description: 'Ex : La Box' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
  ],
  preview: { prepare: () => ({ title: 'En-tête' }) },
})

export const boxPageAbonnementSchema = defineType({
  name: 'boxPageAbonnement',
  title: 'Page Je m\'abonne',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Sur-titre', type: 'string', description: 'Ex : Abonnement' }),
    defineField({ name: 'titre', title: 'Titre', type: 'string', description: 'Ex : Je m\'abonne' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({ name: 'image', title: 'Photo', type: 'image', options: { hotspot: true } }),
  ],
  preview: { prepare: () => ({ title: 'Page Je m\'abonne' }) },
})

export const boxPageOffrirSchema = defineType({
  name: 'boxPageOffrir',
  title: 'Page J\'offre',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Sur-titre', type: 'string', description: 'Ex : Cadeau' }),
    defineField({ name: 'titre', title: 'Titre', type: 'string', description: 'Ex : J\'offre la Box' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({ name: 'image', title: 'Photo', type: 'image', options: { hotspot: true } }),
  ],
  preview: { prepare: () => ({ title: 'Page J\'offre' }) },
})

export const boxPageOffresSchema = defineType({
  name: 'boxPageOffres',
  title: 'Page La Box — Offres',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({ name: 'offresTitre', title: 'Titre de la section', type: 'string', description: 'Ex : À chacun sa box' }),
    defineField({
      name: 'offres',
      title: 'Offres',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'offre',
          fields: [
            defineField({
              name: 'nom',
              title: 'Formule',
              type: 'string',
              readOnly: true,
              description: 'Juste pour repérer quelle box est laquelle ici — le nom est fixé dans le code et ne peut pas être changé.',
            }),
            defineField({
              name: 'image',
              title: 'Photo',
              type: 'image',
              options: { hotspot: true },
              description: "Affichée sur les pages \"Je m'abonne\" et \"J'offre la Box\", à côté de cette formule.",
            }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
            defineField({ name: 'detail', title: 'Détail', type: 'string', description: 'Ex : 2 bouteilles par box' }),
            defineField({ name: 'prix', title: 'Prix de base', type: 'string', description: 'Affiché tant que les prix par durée ci-dessous ne sont pas renseignés. Ex : À partir de 25€ par mois' }),
            defineField({
              name: 'prix3Mois',
              title: 'Prix mensuel — engagement 3 mois',
              type: 'number',
              description: 'En euros. Laisser vide pour afficher le prix de base.',
            }),
            defineField({
              name: 'prix6Mois',
              title: 'Prix mensuel — engagement 6 mois',
              type: 'number',
              description: 'En euros. Laisser vide pour afficher le prix de base.',
            }),
            defineField({
              name: 'prix12Mois',
              title: 'Prix mensuel — engagement 12 mois',
              type: 'number',
              description: 'En euros. Laisser vide pour afficher le prix de base.',
            }),
          ],
          preview: {
            select: { title: 'nom', subtitle: 'prix', media: 'image' },
          },
        },
      ],
    }),
    defineField({ name: 'abonnementTitre', title: 'Ligne durées', type: 'string', description: 'Ex : Abonnements de 3, 6 ou 12 mois' }),
    defineField({ name: 'abonnementTexte', title: 'Précision tarifaire', type: 'string', description: 'Ex : Tarif dégressif suivant la durée d\'abonnement' }),
  ],
  preview: { prepare: () => ({ title: 'Offres' }) },
})

export const boxPageCommentCaMarcheSchema = defineType({
  name: 'boxPageCommentCaMarche',
  title: 'Page La Box — Comment ça marche',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({ name: 'commentCaMarcheTitre', title: 'Titre', type: 'string', description: 'Ex : Comment ça marche ?' }),
    defineField({ name: 'etape1Texte', title: 'Étape 1', type: 'string', description: 'Ex : Je m\'abonne à la box de mon choix' }),
    defineField({ name: 'etape2Texte', title: 'Étape 2', type: 'string', description: 'Ex : Je réceptionne ma commande à la cave le 10 du mois' }),
    defineField({ name: 'etape2Note', title: 'Étape 2 — précision', type: 'string', description: 'Ex : (Pas d\'expédition possible)' }),
  ],
  preview: { prepare: () => ({ title: 'Comment ça marche' }) },
})

export const boxPageTemoignageSchema = defineType({
  name: 'boxPageTemoignage',
  title: 'Page La Box — Témoignages',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({
      name: 'temoignages',
      title: 'Témoignages',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'temoignage',
          fields: [
            defineField({ name: 'citation', title: 'Citation', type: 'text', rows: 3 }),
            defineField({ name: 'auteur', title: 'Auteur', type: 'string', description: 'Ex : Claire, cliente depuis 2024 (optionnel)' }),
          ],
          preview: { select: { title: 'auteur', subtitle: 'citation' } },
        },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Témoignages' }) },
})

export const boxPageFaqSchema = defineType({
  name: 'boxPageFaq',
  title: 'Page La Box — FAQ',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({ name: 'faqTitre', title: 'Titre de la section', type: 'string', description: 'Ex : FAQ' }),
    defineField({
      name: 'faq',
      title: 'Questions / réponses',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'question',
          fields: [
            defineField({ name: 'question', title: 'Question', type: 'string' }),
            defineField({ name: 'reponse', title: 'Réponse', type: 'text', rows: 3 }),
          ],
          preview: {
            select: { title: 'question' },
          },
        },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'FAQ' }) },
})
