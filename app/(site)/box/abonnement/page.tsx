import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { boxPageOffresQuery, boxPageAbonnementQuery } from '@/sanity/lib/queries'
import type { BoxPageHeroData } from '@/sanity/lib/queries'
import { ogImageFromSanity } from '@/app/lib/seo'
import { PageHero } from '../../_components/PageHero'
import { CommandeForm } from '../CommandeForm'
import type { OffreBox } from '../pricing'

export const revalidate = 86400

export async function generateMetadata(): Promise<Metadata> {
  const hero = await client.fetch<BoxPageHeroData | null>(boxPageAbonnementQuery as string).catch(() => null)
  return {
    title: "Je m'abonne à la Box",
    alternates: { canonical: '/box/abonnement' },
    description: "Choisissez votre formule et la durée de votre abonnement à la Box Vin'Aroha.",
    openGraph: { images: ogImageFromSanity(hero?.image?.asset?.url) },
  }
}

export default async function AbonnementBoxPage() {
  const [data, hero] = await Promise.all([
    client.fetch<{ offres?: OffreBox[] } | null>(boxPageOffresQuery as string).catch(() => null),
    client.fetch<BoxPageHeroData | null>(boxPageAbonnementQuery as string).catch(() => null),
  ])

  return (
    <main>
      <PageHero
        eyebrow={hero?.eyebrow ?? 'Abonnement'}
        title={hero?.titre ?? "Je m'abonne"}
        description={hero?.description ?? 'Choisissez la formule et la durée qui vous conviennent, nous nous occupons du reste.'}
        imageUrl={hero?.image?.asset?.url}
      />
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <CommandeForm type="abonnement" offres={data?.offres} />
        </div>
      </section>
    </main>
  )
}
