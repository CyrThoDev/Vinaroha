'use client'

import { useState } from 'react'
import Image from 'next/image'
import { DUREES, FORMULE_VALUES, NOMS_OFFRES, OFFRES_DEFAUT, prixAffiche, type DureeMois, type OffreBox } from './pricing'

type CommandeFormProps = {
  type: 'abonnement' | 'offrir'
  offres?: OffreBox[]
}

export function CommandeForm({ type, offres }: CommandeFormProps) {
  const items = offres && offres.length > 0 ? offres : OFFRES_DEFAUT
  const formules = items.slice(0, FORMULE_VALUES.length).map((offre, i) => ({ value: FORMULE_VALUES[i], nom: NOMS_OFFRES[i], offre }))

  const [formule, setFormule] = useState(formules[0].value)
  const [duree, setDuree] = useState<DureeMois>(DUREES[0].mois)
  const [nom, setNom] = useState('')
  const [destinataire, setDestinataire] = useState('')
  const [envoiDirect, setEnvoiDirect] = useState(false)
  const [destinataireEmail, setDestinataireEmail] = useState('')
  const [email, setEmail] = useState('')
  const [telephone, setTelephone] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const formuleActuelle = formules.find((f) => f.value === formule) ?? formules[0]
  const dureeActuelle = DUREES.find((d) => d.mois === duree) ?? DUREES[0]

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault()
    setStatus('loading')

    const res = await fetch('/api/box-commande', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, formule, duree: dureeActuelle.label, prix: prixAffiche(formuleActuelle.offre, duree), nom, destinataire, envoiDirect, destinataireEmail, email, telephone, message, website }),
    })
    const data = await res.json()

    if (data.success) {
      setStatus('success')
      setFeedback(data.message)
    } else {
      setStatus('error')
      setFeedback(data.error ?? 'Une erreur est survenue. Vous pouvez aussi nous écrire directement à contact(@)vinaroha.com.')
    }
  }

  if (status === 'success') {
    return (
      <div className="max-w-lg mx-auto p-8 text-center">
        <h2 className="font-accent text-3xl uppercase text-zinc-900 mb-2">Merci !</h2>
        <p className="text-zinc-600">{feedback}</p>
        <p className="text-zinc-500  mt-4">Delphine vous recontactera très vite à l&apos;adresse indiquée.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-10">
      <form onSubmit={handleSubmit} className="max-w-5xl flex flex-col gap-8">

      {/* Piège anti-robots - invisible et ignoré par les humains */}
      <input
        type="text"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] w-px h-px opacity-0"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Colonne gauche - formule et durée */}
        <div className="flex flex-col gap-8">

          {/* Formule */}
          <div>
            <p className="font-black uppercase   text-zinc-500 mb-3">Choisissez votre formule</p>
            <div className="flex flex-col gap-3">
              {formules.map((f) => (
                <label
                  key={f.value}
                  className={`flex items-center justify-between gap-4 border rounded-xl px-5 py-4 cursor-pointer transition-colors ${
                    formule === f.value ? 'border-yellow bg-yellow/10' : 'border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <input
                      type="radio"
                      name="formule"
                      value={f.value}
                      checked={formule === f.value}
                      onChange={() => setFormule(f.value)}
                      className="accent-yellow"
                    />
                    {f.offre.image?.asset?.url && (
                      <span className="relative inline-block w-14 h-14 rounded-lg overflow-hidden shrink-0">
                        <Image src={f.offre.image.asset.url} alt={f.nom} fill sizes="56px" className="object-cover" />
                      </span>
                    )}
                    <span className="flex items-baseline gap-1.5">
                      <span className="font-lovelo text-lg uppercase leading-none text-zinc-900">La Box</span>
                      <span className="font-railey text-xl text-yellow">{f.nom}</span>
                    </span>
                  </span>
                  <span className=" text-zinc-500">{f.offre.prix}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Durée */}
          <div>
            <p className="font-black uppercase   text-zinc-500 mb-3">Durée d&apos;abonnement</p>
            <div className="flex gap-3">
              {DUREES.map((d) => (
                <label
                  key={d.mois}
                  className={`flex-1 text-center border rounded-xl py-3 cursor-pointer font-black uppercase  transition-colors ${
                    duree === d.mois ? 'border-yellow bg-yellow/10 text-zinc-900' : 'border-zinc-200 text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="duree"
                    value={d.mois}
                    checked={duree === d.mois}
                    onChange={() => setDuree(d.mois)}
                    className="sr-only"
                  />
                  {d.label}
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Colonne droite - coordonnées, récapitulatif, envoi */}
        <div className="flex flex-col gap-8">

          {/* Coordonnées */}
          <div className="flex flex-col gap-3">
            <p className="font-black uppercase   text-zinc-500">Vos coordonnées</p>
            <input
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Nom et prénom"
              required
              disabled={status === 'loading'}
              className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:border-yellow disabled:opacity-60"
            />
            {type === 'offrir' && (
              <>
                <input
                  type="text"
                  value={destinataire}
                  onChange={(e) => setDestinataire(e.target.value)}
                  placeholder="Nom de la personne à qui vous offrez la box"
                  required
                  disabled={status === 'loading'}
                  className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:border-yellow disabled:opacity-60"
                />
                <label className="flex items-center gap-2 text-zinc-700 px-1">
                  <input
                    type="checkbox"
                    checked={envoiDirect}
                    onChange={(e) => setEnvoiDirect(e.target.checked)}
                    disabled={status === 'loading'}
                    className="accent-yellow"
                  />
                  Envoyer le bon cadeau directement à la personne
                </label>
                {envoiDirect && (
                  <input
                    type="email"
                    value={destinataireEmail}
                    onChange={(e) => setDestinataireEmail(e.target.value)}
                    placeholder="Email de la personne à qui vous offrez la box"
                    required
                    disabled={status === 'loading'}
                    className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:border-yellow disabled:opacity-60"
                  />
                )}
              </>
            )}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre email"
              required
              disabled={status === 'loading'}
              className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:border-yellow disabled:opacity-60"
            />
            <input
              type="tel"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              placeholder="Téléphone (optionnel)"
              disabled={status === 'loading'}
              className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:border-yellow disabled:opacity-60"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={type === 'offrir' ? 'Un message pour la personne à qui vous offrez la box ? (optionnel)' : 'Une précision à nous transmettre ? (optionnel)'}
              rows={3}
              disabled={status === 'loading'}
              className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:border-yellow disabled:opacity-60 resize-none"
            />
          </div>

          {/* Récapitulatif de la sélection */}
          <div className="rounded-xl border border-yellow bg-yellow/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-xs uppercase font-black text-zinc-500 mb-1">Votre sélection</p>
              <p className="flex items-baseline gap-1.5 flex-wrap">
                <span className="font-lovelo text-lg uppercase leading-none text-zinc-900">La Box</span>
                <span className="font-railey text-xl text-yellow">{formuleActuelle.nom}</span>
                <span className="text-zinc-500">· {dureeActuelle.label}</span>
              </p>
            </div>
            <p className="font-black text-yellow sm:text-right shrink-0">{prixAffiche(formuleActuelle.offre, duree)}</p>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="bg-black text-white font-black uppercase   px-8 py-4 rounded-lg hover:opacity-80 transition-opacity disabled:opacity-50 w-fit"
          >
            {status === 'loading' ? 'Envoi en cours…' : 'Envoyer ma demande'}
          </button>

          {status === 'error' && (
            <p className="text-red-600 ">{feedback}</p>
          )}

          <p className="text-[0.6875rem] text-zinc-500">
            Cette demande est envoyée directement à notre équipe, qui revient vers vous rapidement pour finaliser
            {type === 'offrir' ? ' le cadeau' : " l'abonnement"} et le règlement.
          </p>

        </div>

      </div>
      </form>
    </div>
  )
}
