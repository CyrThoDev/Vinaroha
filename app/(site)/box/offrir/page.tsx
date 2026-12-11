import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { boxPageOffresQuery, boxPageDuMoisQuery } from '@/sanity/lib/queries'
import type { BoxDuMoisData } from '@/sanity/lib/queries'
import { PageHero } from '../../_components/PageHero'
import { CommandeForm } from '../CommandeForm'
import type { OffreBox } from '../pricing'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Offrir la Box',
  description: "Offrez la Box Vin'Aroha : choisissez la formule et la durée, nous nous chargeons de l'envoi.",
}

export default async function OffrirBoxPage() {
  const [data, boxDuMois] = await Promise.all([
    client.fetch<{ offres?: OffreBox[] } | null>(boxPageOffresQuery as string).catch(() => null),
    client.fetch<BoxDuMoisData | null>(boxPageDuMoisQuery as string).catch(() => null),
  ])

  return (
    <main>
      <PageHero
        eyebrow="Cadeau"
        title="J'offre la Box"
        description="Faites plaisir à un proche amateur de vin : choisissez la formule et la durée, on s'occupe du reste."
        imageUrl={boxDuMois?.image?.asset?.url}
      />
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <CommandeForm type="offrir" offres={data?.offres} />
        </div>
      </section>
    </main>
  )
}
