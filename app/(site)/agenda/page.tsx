import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { agendaPageQuery, eventsQuery, mergeSections } from '@/sanity/lib/queries'
import type { AgendaPageData, SanityEvent } from '@/sanity/lib/queries'
import { ogImageFromSanity } from '@/app/lib/seo'
import { Asset } from '@/app/components/Asset'
import { PageHero } from '../_components/PageHero'
import { NosEvenements } from './NosEvenements'
import AgendaView from './AgendaView'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const raw = await client.fetch<Record<string, unknown> | null>(agendaPageQuery as string).catch(() => null)
  const page = raw ? mergeSections<AgendaPageData>(raw) : null
  return {
    title: "Agenda",
    alternates: { canonical: '/agenda' },
    description:
      "Retrouvez tous les événements Vin'Aroha à Mimizan : dégustations, masterclasses, rencontres producteurs, apéros et événements sur-mesure. Inscrivez-vous en ligne.",
    openGraph: {
      title: "Agenda - Vin'Aroha, Mimizan",
      description:
        "Dégustations, masterclasses, rencontres producteurs et apéros à Mimizan (Landes). Réservez votre place.",
      images: ogImageFromSanity(page?.image?.asset?.url),
    },
  }
}

export default async function AgendaPage() {
  const [raw, events] = await Promise.all([
    client.fetch<Record<string, unknown> | null>(agendaPageQuery as string).catch(() => null),
    client.fetch<SanityEvent[]>(eventsQuery as string).catch(() => []),
  ])
  const page = raw ? mergeSections<AgendaPageData>(raw) : null

  return (
    <main>
      <PageHero
        title={page?.titre ?? "L'Agenda"}
        description={
          page?.description ??
          'Dégustations, masterclasses, rencontres producteurs... Tous nos événements, en un seul endroit.'
        }
        imageUrl={page?.image?.asset?.url}
        color="#357d4f"
        lightText
        titleFont="accent"
        decoVigne
        decoVigneSide="right"
        decoVignePosition="corner"
        imageSize="w-96"
        imageFit="contain"
        imageVerticalPadding="py-2"
      />
      <NosEvenements titre={page?.evenementsTitre} evenements={page?.evenements} />
      <section className="bg-background py-12 md:py-16 px-6 relative overflow-hidden">
        <Asset
          name="bouteille"
          color="#357d4f"
          className="block absolute top-0 right-4 md:right-12 w-16 md:w-32 pointer-events-none select-none [&_svg]:w-full [&_svg]:h-auto"
        />
        <div className="max-w-5xl mx-auto relative">
          <h2 className="font-accent text-4xl md:text-5xl uppercase leading-none text-zinc-900 mb-6 sm:mb-10">
            Nos prochaines dates
          </h2>
          <AgendaView events={events} />
        </div>
      </section>
    </main>
  )
}
