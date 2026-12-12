import type { StructureResolver } from 'sanity/structure'

// Élément de menu "singleton" : pointe toujours vers le même document (id === type),
// pour ne jamais permettre d'en créer un second par erreur.
const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem()
    .id(type)
    .title(title)
    .schemaType(type)
    .child(S.document().schemaType(type).documentId(type))

// Dossier listant les sections d'une page à onglets, une sous l'autre.
const pageFolder = (
  S: Parameters<StructureResolver>[0],
  title: string,
  sections: Array<{ type: string; title: string }>
) =>
  S.listItem()
    .title(title)
    .child(
      S.list()
        .title(title)
        .items(sections.map(({ type, title: sectionTitle }) => singleton(S, type, sectionTitle)))
    )

export const structure: StructureResolver = async (S, context) => {
  // Le client du contexte est authentifié avec la session Studio de l'utilisateur connecté —
  // contrairement à un client créé à la main ici, qui serait anonyme et ne verrait pas les
  // documents soumis aux règles de permission du projet (ex: "producteur" renvoie 0 en anonyme).
  const client = context.getClient({ apiVersion: '2025-05-25' })
  // Un producteur avec un brouillon non publié existe sous deux _id ("drafts.xxx" et "xxx") :
  // un count() brut les compte deux fois pour la même fiche. On déduplique en retirant le
  // préfixe "drafts." avant de compter les identités distinctes.
  const producteursCount = await client
    .fetch<string[]>('*[_type == "producteur"]._id')
    .then((ids) => new Set(ids.map((id) => (id.startsWith('drafts.') ? id.slice(7) : id))).size)
    .catch(() => undefined)

  return S.list()
    .title('Contenu')
    .items([
      S.documentTypeListItem('siteSettings').title('Coordonnées'),
      S.documentTypeListItem('homePage').title("Page d'accueil"),

      S.divider(),

      pageFolder(S, 'Page La Box', [
        { type: 'boxPageHero', title: 'En-tête' },
        { type: 'boxPageOffres', title: 'Offres' },
        { type: 'boxPageCommentCaMarche', title: 'Comment ça marche' },
        { type: 'boxPageTemoignage', title: 'Témoignages' },
        { type: 'boxPageFaq', title: 'FAQ' },
        { type: 'boxPageAbonnement', title: "Page Je m'abonne" },
        { type: 'boxPageOffrir', title: "Page J'offre" },
      ]),
      pageFolder(S, 'Page Producteurs', [
        { type: 'producteursPageHero', title: 'En-tête' },
        { type: 'producteursPageRencontrer', title: 'Rencontre' },
        { type: 'producteursPageGalerie', title: 'Galerie' },
      ]),
      pageFolder(S, 'Page Agenda', [
        { type: 'agendaPageHero', title: 'En-tête' },
        { type: 'agendaPageEvenements', title: 'Nos événements' },
      ]),
      pageFolder(S, 'Page La Cave', [
        { type: 'cavePageHero', title: 'En-tête' },
        { type: 'cavePageValeurs', title: 'Vos valeurs' },
        { type: 'cavePageEquipe', title: 'Notre équipe' },
        { type: 'cavePageProjets', title: 'Vos projets' },
        { type: 'cavePageAvis', title: 'Avis clients' },
        { type: 'cavePageGalerie', title: 'Galerie' },
      ]),
      pageFolder(S, 'Page Vos Événements & Cadeaux', [
        { type: 'evenementsPageHero', title: 'En-tête' },
        { type: 'evenementsPageSections', title: 'Sections' },
        { type: 'evenementsPageCommentCaMarche', title: 'Comment ça se passe' },
        { type: 'evenementsPageBandeau', title: 'Bandeau photo' },
      ]),
      pageFolder(S, 'Page Pro & Restaurateurs', [
        { type: 'proPageHero', title: 'En-tête' },
        { type: 'proPageAvantages', title: 'Avantages' },
        { type: 'proPageOffre', title: 'Notre offre' },
        { type: 'proPageCommentCaMarche', title: 'Comment ça marche' },
        { type: 'proPageTemoignages', title: 'Témoignages' },
        { type: 'proPageFaq', title: 'FAQ' },
      ]),

      S.divider(),

      S.documentTypeListItem('producteur').title(
        producteursCount != null ? `Producteurs (${producteursCount})` : 'Producteurs'
      ),
      S.documentTypeListItem('eventType').title("Types d'événements"),
      S.documentTypeListItem('event').title('Événements'),
    ])
}
