import type { Metadata } from 'next'
import type { PortableTextBlock } from '@portabletext/react'
import { client } from '@/sanity/lib/client'
import { homePageQuery, siteSettingsQuery, eventsQuery, producteurDuMoisQuery, evenementsPageQuery } from '@/sanity/lib/queries'
import type { SanityEvent, EvenementsPageData } from '@/sanity/lib/queries'
import { ogImageFromSanity } from '@/app/lib/seo'
import { CaveEtHalles } from './_components/home/CaveEtHalles'
import { BoxAbonnement } from './_components/home/BoxAbonnement'
import { ProchainesDates } from './_components/home/ProchainesDates'
import { ProducteurDuMois } from './_components/home/ProducteurDuMois'
import { CoupsDeCoeur } from './_components/home/CoupsDeCoeur'
import { EvenementsEtCadeaux } from './_components/home/EvenementsEtCadeaux'

export const revalidate = 86400

export async function generateMetadata(): Promise<Metadata> {
  const homepage = await client.fetch<HomePage | null>(homePageQuery as string).catch(() => null)
  return {
    title: "Cave à vins à Mimizan",
    description:
      "Vin'Aroha, votre cave à vins bio à Mimizan (Landes). Découvrez nos sélections de producteurs engagés, notre box vin mensuelle et nos prochains événements.",
    alternates: { canonical: '/' },
    openGraph: {
      title: "Vin'Aroha - Cave à vins bio, Mimizan",
      description:
        "Votre cave à vins bio à Mimizan. Box vin, dégustations, masterclasses et rencontres producteurs.",
      images: ogImageFromSanity(homepage?.heroCave?.photo?.asset?.url),
    },
  }
}

type PlageHoraire = { jours: string; heures: string }

type HomePage = {
  heroCave?: { photo?: { asset?: { url: string } }; titre?: string; texte?: string; ctaLabel?: string }
  hero?: { image?: { asset?: { url: string } }; eyebrow?: string; titre?: string; texte?: string }
  caveEtHalles?: {
    caveTexte?: string
    cavePhoto?: { asset?: { url: string } }
    hallesTexte?: string
    hallesPhoto?: { asset?: { url: string } }
  }
  evenementsCadeaux?: { eyebrow?: string; titre?: string; texte?: string }
  agendaAffiche?: { asset?: { url: string } }
  coupsDeCoeur?: Array<{ _id: string; name: string; region?: string; appellationPrincipale?: string; photo?: { asset?: { url: string } } }>
  coupsDeCoeurFond?: { asset?: { url: string } }
}

type Producteur = { _id: string; name: string; region?: string; appellationPrincipale?: string; description?: PortableTextBlock[]; photo?: { asset?: { url: string } } }

type Settings = {
  horairesCave?: PlageHoraire[]
  horairesHalles?: PlageHoraire[]
}

export default async function HomePage() {
  const [homepage, settings, events, producteur, evenementsPage] = await Promise.all([
    client.fetch<HomePage>(homePageQuery as string).catch(() => null),
    client.fetch<Settings>(siteSettingsQuery as string).catch(() => null),
    client.fetch<SanityEvent[]>(eventsQuery as string).catch(() => []),
    client.fetch<Producteur | null>(producteurDuMoisQuery as string).catch(() => null),
    client.fetch<EvenementsPageData | null>(evenementsPageQuery as string).catch(() => null),
  ])

  const hero         = homepage?.hero
  const heroCave     = homepage?.heroCave
  const coupsDeCoeur = homepage?.coupsDeCoeur ?? []
  const horairesCave    = settings?.horairesCave   ?? []
  const horairesHalles  = settings?.horairesHalles ?? []
  const nextEvents   = events.slice(0, 5)

  return (
    <main>
      <CaveEtHalles
        horairesCave={horairesCave}
        horairesHalles={horairesHalles}
        photoUrl={heroCave?.photo?.asset?.url}
        titre={heroCave?.titre}
        texte={heroCave?.texte}
        ctaLabel={heroCave?.ctaLabel}
        caveTexte={homepage?.caveEtHalles?.caveTexte}
        cavePhotoUrl={homepage?.caveEtHalles?.cavePhoto?.asset?.url}
        hallesTexte={homepage?.caveEtHalles?.hallesTexte}
        hallesPhotoUrl={homepage?.caveEtHalles?.hallesPhoto?.asset?.url}
      />
      <BoxAbonnement
        imageUrl={hero?.image?.asset?.url}
        eyebrow={hero?.eyebrow}
        titre={hero?.titre}
        texte={hero?.texte}
      />
      <ProchainesDates events={nextEvents} posterUrl={homepage?.agendaAffiche?.asset?.url} />
      <ProducteurDuMois producteur={producteur ?? undefined} />
      <CoupsDeCoeur items={coupsDeCoeur} backgroundImageUrl={homepage?.coupsDeCoeurFond?.asset?.url} />
      <EvenementsEtCadeaux
        eyebrow={homepage?.evenementsCadeaux?.eyebrow}
        titre={homepage?.evenementsCadeaux?.titre}
        texte={homepage?.evenementsCadeaux?.texte}
        items={(evenementsPage?.sections ?? []).map((s) => ({
          label: s.badge,
          href: '/evenements',
          imageUrl: s.image?.asset?.url,
        }))}
      />
    </main>
  )
}
