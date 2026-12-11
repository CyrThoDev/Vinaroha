import { Asset } from '@/app/components/Asset'

type Avantage = { titre?: string; texte?: string }

type AvantagesProps = {
  titre?: string
  avantages?: Avantage[]
}

const AVANTAGES_DEFAUT: Avantage[] = [
  {
    titre: 'Vins bio et biodynamiques sélectionnés',
    texte: 'Une sélection de vins bio et biodynamiques choisis avec soin auprès de producteurs engagés.',
  },
  {
    titre: 'Accompagnement personnalisé',
    texte: "Un conseil sur-mesure pour composer une carte qui vous ressemble, adaptée à votre cuisine et à votre clientèle.",
  },
  {
    titre: 'Tarifs dégressifs',
    texte: 'Des tarifs professionnels avantageux, ajustés selon les volumes commandés.',
  },
  {
    titre: 'Flexibilité des volumes',
    texte: "Des quantités adaptées à votre activité, de la caisse ponctuelle à l'approvisionnement régulier.",
  },
]

const ICONES = ['grapes', 'leaf', 'gift', 'bouteillevin'] as const

export function Avantages({ titre, avantages }: AvantagesProps) {
  const items = avantages && avantages.length > 0 ? avantages : AVANTAGES_DEFAUT

  return (
    <section className="bg-background py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-accent text-4xl md:text-5xl uppercase leading-none text-zinc-900 mb-16 text-center">
          {titre ?? 'Pourquoi nous faire confiance'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-14">
          {items.map((a, i) => {
            const icone = ICONES[i % ICONES.length]
            return (
              <div key={a.titre ?? i} className="flex gap-4">
                <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                  <Asset
                    name={icone}
                    color="#D25200"
                    color2={icone === 'leaf' ? '#EBB132' : undefined}
                    className="w-full h-full [&_svg]:w-full [&_svg]:h-full"
                  />
                </div>
                <div>
                  <p className="font-black text-zinc-900 mb-1">{a.titre}</p>
                  <p className="text-zinc-600">{a.texte}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
