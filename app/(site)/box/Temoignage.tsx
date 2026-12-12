type Temoignage = {
  citation?: string
  auteur?: string
}

type TemoignageProps = {
  temoignages?: Temoignage[]
}

export function Temoignage({ temoignages }: TemoignageProps) {
  const items = (temoignages ?? []).filter((t) => t.citation)
  if (items.length === 0) return null

  if (items.length === 1) {
    const { citation, auteur } = items[0]
    return (
      <section className="bg-background py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <span className="font-black text-6xl md:text-7xl text-zinc-300 leading-none" aria-hidden="true">
            &ldquo;
          </span>
          <p className="text-base md:text-lg text-zinc-800 leading-relaxed -mt-4 md:whitespace-nowrap">
            {citation}
          </p>
          {auteur && <p className="text-base text-zinc-500 mt-3">— {auteur}</p>}
        </div>
      </section>
    )
  }

  return (
    <section className="bg-background py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        {items.map((t, i) => (
          <div key={t.auteur ?? i} className="flex flex-col items-center text-center gap-4">
            <span className="font-black text-4xl text-zinc-300 leading-none" aria-hidden="true">&ldquo;</span>
            <p className="text-zinc-700 leading-relaxed">{t.citation}</p>
            {t.auteur && <p className="text-zinc-500 mt-auto">— {t.auteur}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
