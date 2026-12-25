import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { boxPageOffresQuery, boxPageOffrirQuery } from '@/sanity/lib/queries'
import type { BoxPageHeroData } from '@/sanity/lib/queries'
import { ogImageFromSanity } from '@/app/lib/seo'
import { PageHero } from '../../_components/PageHero'
import { CommandeForm } from '../CommandeForm'
import type { OffreBox } from '../pricing'

export const revalidate = 86400

export async function generateMetadata(): Promise<Metadata> {
  const hero = await client.fetch<BoxPageHeroData | null>(boxPageOffrirQuery as string).catch(() => null)
  return {
    title: 'Offrir la Box',
    alternates: { canonical: '/box/offrir' },
    description: "Offrez la Box Vin'Aroha : choisissez la formule et la durée, nous nous chargeons de l'envoi.",
    openGraph: { images: ogImageFromSanity(hero?.image?.asset?.url) },
  }
}

export default async function OffrirBoxPage() {
  const [data, hero] = await Promise.all([
    client.fetch<{ offres?: OffreBox[] } | null>(boxPageOffresQuery as string).catch(() => null),
    client.fetch<BoxPageHeroData | null>(boxPageOffrirQuery as string).catch(() => null),
  ])

  return (
    <main>
      <PageHero
        eyebrow={hero?.eyebrow ?? 'Cadeau'}
        title={hero?.titre ?? "J'offre la Box"}
        description={hero?.description ?? 'Faites plaisir à un proche amateur de vin : choisissez la formule et la durée, on s\'occupe du reste.'}
        imageUrl={hero?.image?.asset?.url}
      />
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <CommandeForm type="offrir" offres={data?.offres} />
        </div>
      </section>
    </main>
  )
}
