import Image from 'next/image'
import { Asset } from '@/app/components/Asset'

type Temoignage = { etablissement?: string; auteur?: string; logo?: { asset?: { url: string } }; citation?: string }

type TemoignagesProps = {
  titre?: string
  temoignages?: Temoignage[]
}

const TEMOIGNAGES_DEFAUT: Temoignage[] = [
  {
    etablissement: 'Restaurant Le Comptoir',
    auteur: 'Julien',
    citation:
      "Une sélection toujours juste et un vrai accompagnement pour composer notre carte. Nos clients redemandent régulièrement les cuvées conseillées par l'équipe.",
  },
  {
    etablissement: 'Bistrot des Halles',
    auteur: 'Camille',
    citation:
      "Réactifs, à l'écoute et de très bons conseils. La livraison est toujours dans les temps et les tarifs pro sont très corrects.",
  },
  {
    etablissement: 'La Table Marine',
    auteur: 'Marc',
  },
]

export function Temoignages({ titre, temoignages }: TemoignagesProps) {
  const items = temoignages && temoignages.length > 0 ? temoignages : TEMOIGNAGES_DEFAUT

  return (
    <section className="relative bg-background py-16 px-6">
      <Asset
        name="leaf"
        color="#357d4f"
        color2="#EBB132"
        className="absolute -top-24 md:-top-28 right-6 md:right-16 w-32 md:w-36 -rotate-12 -scale-x-100 pointer-events-none select-none z-10 [&_svg]:w-full [&_svg]:h-auto"
      />
      <div className="relative max-w-6xl mx-auto">
        <h2 className="font-accent text-4xl md:text-5xl uppercase leading-none text-zinc-900 mb-12">
          {titre ?? 'Ils nous font confiance'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div
              key={t.etablissement ?? i}
              className="flex flex-col gap-4 rounded-xl border border-zinc-200 p-6 transition-colors hover:border-zinc-400"
            >
              {t.logo?.asset?.url && (
                <span className="relative inline-block h-10 w-28">
                  <Image src={t.logo.asset.url} alt={t.etablissement ?? ''} fill className="object-contain object-left" />
                </span>
              )}
              <div>
                <p className="font-accent text-2xl uppercase leading-none text-zinc-900">{t.etablissement}</p>
                {t.auteur && <p className="text-sm text-zinc-500 mt-1.5">{t.auteur}</p>}
              </div>
              {t.citation && (
                <p className="text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 pt-4 mt-auto">
                  {t.citation}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
