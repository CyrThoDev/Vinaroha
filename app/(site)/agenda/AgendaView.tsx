'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'
import type { SanityEvent, SanityEventType } from '@/sanity/lib/queries'

function fmtDate(iso: string) {
  const d = new Date(iso)
  const weekday = d.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', '')
  const month = d.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '')
  return {
    label: `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)} ${d.getDate()} ${month}`,
  }
}

function fmtTime(iso: string) {
  const d = new Date(iso)
  return `${d.getHours()}h${d.getMinutes().toString().padStart(2, '0')}`
}

export default function AgendaView({ events }: { events: SanityEvent[] }) {
  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }, [])

  const [activeType, setActiveType] = useState<string | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)

  const eventTypes = useMemo(() => {
    const map = new Map<string, SanityEventType>()
    events.forEach(e => { if (e.eventType) map.set(e.eventType._id, e.eventType) })
    return [...map.values()]
  }, [events])

  const upcoming = useMemo(
    () => events.filter(e =>
      new Date(e.date) >= today &&
      (!activeType || e.eventType?._id === activeType)
    ),
    [events, today, activeType]
  )

  return (
    <div>

      {/* ── FILTRES ─────────────────────────────────────── */}
      {eventTypes.length > 0 && (
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-10">
          <button
            onClick={() => setActiveType(null)}
            className={`rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-base sm:text-base border transition-colors ${
              activeType === null
                ? 'bg-green text-white border-green'
                : 'border-zinc-400 text-zinc-700 hover:border-green hover:text-green'
            }`}
          >
            Tout
          </button>

          {eventTypes.map(et => (
            <button
              key={et._id}
              onClick={() => setActiveType(et._id)}
              className={`rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-base sm:text-base border transition-colors ${
                activeType === et._id
                  ? 'bg-green text-white border-green'
                  : 'border-zinc-400 text-zinc-700 hover:border-green hover:text-green'
              }`}
            >
              {et.name}
            </button>
          ))}
        </div>
      )}

      {/* ── LISTE DES ÉVÉNEMENTS ────────────────────────── */}
      {upcoming.length === 0 ? (
        <div className="text-center py-16 sm:py-24 text-zinc-400">
          <p className="text-base sm:text-base">Aucun événement à venir.</p>
          <p className="mt-2 opacity-70 text-base sm:text-base">Revenez bientôt ou suivez-nous sur les réseaux !</p>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-zinc-200">
          {upcoming.map(ev => {
            const { label } = fmtDate(ev.date)
            const time = ev.endDate ? `${fmtTime(ev.date)} - ${fmtTime(ev.endDate)}` : fmtTime(ev.date)
            const tarif = ev.tarif ? `${ev.tarif}${ev.surReservation ? ' sur réservation' : ''}` : null
            const details = [
              ev.intervenant ? `avec ${ev.intervenant}` : null,
              time,
              ev.location,
              tarif,
            ].filter(Boolean).join(' · ')
            const isOpen = openId === ev._id
            const hasDetails = Boolean(ev.description?.length || ev.image?.asset?.url)

            return (
              <article key={ev._id} className="py-4 sm:py-6">
                <div
                  role={hasDetails ? 'button' : undefined}
                  tabIndex={hasDetails ? 0 : undefined}
                  aria-expanded={hasDetails ? isOpen : undefined}
                  onClick={() => hasDetails && setOpenId(isOpen ? null : ev._id)}
                  onKeyDown={(e) => {
                    if (!hasDetails) return
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setOpenId(isOpen ? null : ev._id)
                    }
                  }}
                  className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-10 ${hasDetails ? 'cursor-pointer' : ''}`}
                >
                  <div className="shrink-0 sm:w-32">
                    <p className="font-fontjek text-xl sm:text-2xl text-zinc-900">{label}</p>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-urbanist font-black text-base sm:text-lg text-black leading-tight">{ev.title}</h3>
                      {details && <p className="text-zinc-500 text-base sm:text-base mt-0.5">{details}</p>}
                      {ev.eventType && (
                        <span className="inline-block bg-green text-white text-base font-black px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full mt-2">
                          {ev.eventType.name}
                        </span>
                      )}
                      {hasDetails && (
                        <span className="flex items-center gap-1.5 font-fontjek text-base sm:text-lg text-green mt-2">
                          {isOpen ? 'Replier' : 'En savoir plus'}
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          >
                            <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      )}
                    </div>

                    {ev.yurplanUrl && (
                      <a
                        href={ev.yurplanUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 font-fontjek text-base sm:text-lg border-b border-zinc-400 pb-0.5 text-black hover:text-green hover:border-green transition-colors w-fit"
                      >
                        Inscription
                      </a>
                    )}
                  </div>
                </div>

                {isOpen && hasDetails && (
                  <div className="mt-4 sm:ml-[9.5rem] flex flex-col sm:flex-row gap-4 sm:gap-8">
                    {ev.image?.asset?.url && (
                      <div
                        className="relative w-40 max-w-[50%] sm:w-48 shrink-0 rounded-lg overflow-hidden mx-auto sm:mx-0"
                        style={{
                          aspectRatio: ev.image.asset.metadata
                            ? `${ev.image.asset.metadata.dimensions.width} / ${ev.image.asset.metadata.dimensions.height}`
                            : '3 / 4',
                        }}
                      >
                        <Image
                          src={ev.image.asset.url}
                          alt={ev.title}
                          fill
                          sizes="12rem"
                          className="object-contain"
                        />
                      </div>
                    )}
                    {ev.description && ev.description.length > 0 && (
                      <div className="text-zinc-600 text-base leading-relaxed flex flex-col gap-2">
                        <PortableText value={ev.description} />
                        {ev.yurplanUrl && (
                          <a
                            href={ev.yurplanUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="font-fontjek text-base sm:text-lg border-b border-zinc-400 pb-0.5 text-black hover:text-green hover:border-green transition-colors w-fit mt-2"
                          >
                            Inscription
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}

    </div>
  )
}
