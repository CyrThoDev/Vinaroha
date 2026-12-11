import Image from 'next/image'

type BoxDuMoisProps = {
  imageUrl?: string
  nom?: string
  description?: string
}

export function BoxDuMois({ imageUrl, nom, description }: BoxDuMoisProps) {
  if (!imageUrl && !nom && !description) return null

  return (
    <section className="py-12 px-6 bg-background">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {imageUrl && (
          <div className="relative aspect-square rounded-2xl overflow-hidden order-1 md:order-2">
            <Image src={imageUrl} alt={nom ?? 'Box du mois'} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
          </div>
        )}
        <div className="order-2 md:order-1">
          <p className="font-black uppercase text-zinc-500 mb-2">Exemple de box</p>
          {nom && <h2 className="font-accent text-3xl md:text-4xl uppercase leading-none text-zinc-900 mb-4">{nom}</h2>}
          {description && <p className="text-zinc-600 whitespace-pre-line">{description}</p>}
        </div>
      </div>
    </section>
  )
}
