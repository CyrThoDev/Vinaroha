import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { boxPageOffresQuery, boxPageDuMoisQuery } from '@/sanity/lib/queries'
import type { BoxDuMoisData } from '@/sanity/lib/queries'
import { PageHero } from '../../_components/PageHero'
import { CommandeForm } from '../CommandeForm'
import type { OffreBox } from '../pricing'

export const revalidate = 86400

export const metadata: Metadata = {
  title: "Je m'abonne à la Box",
  description: "Choisissez votre formule et la durée de votre abonnement à la Box Vin'Aroha.",
}

export default async function AbonnementBoxPage() {
  const [data, boxDuMois] = await Promise.all([
    client.fetch<{ offres?: OffreBox[] } | null>(boxPageOffresQuery as string).catch(() => null),
    client.fetch<BoxDuMoisData | null>(boxPageDuMoisQuery as string).catch(() => null),
  ])

  return (
    <main>
      <PageHero
        eyebrow="Abonnement"
        title="Je m'abonne"
        description="Choisissez la formule et la durée qui vous conviennent, nous nous occupons du reste."
        imageUrl={boxDuMois?.image?.asset?.url}
      />
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <CommandeForm type="abonnement" offres={data?.offres} />
        </div>
      </section>
    </main>
  )
}
