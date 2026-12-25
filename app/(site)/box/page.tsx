import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { boxPageQuery, mergeSections } from '@/sanity/lib/queries'
import type { BoxPageData } from '@/sanity/lib/queries'
import { ogImageFromSanity } from '@/app/lib/seo'
import { PageHero } from '../_components/PageHero'
import { OffresBox } from './OffresBox'
import { CommentCaMarche } from './CommentCaMarche'
import { Temoignage } from './Temoignage'
import { FAQ } from './FAQ'

export const revalidate = 86400

export async function generateMetadata(): Promise<Metadata> {
  const raw = await client.fetch<Record<string, unknown> | null>(boxPageQuery as string).catch(() => null)
  const page = raw ? mergeSections<BoxPageData>(raw) : null
  return {
    title: 'La Box',
    alternates: { canonical: '/box' },
    description:
      "La Box Vin'Aroha : chaque mois, une sélection de cuvées dénichées par Delphine, à déguster chez vous ou à offrir.",
    openGraph: { images: ogImageFromSanity(page?.image?.asset?.url) },
  }
}

const DESCRIPTION_DEFAUT = [
  'Deux vins par mois spécialement sélectionnés par notre équipe',
  'Des fiches explicatives pour découvrir les vignerons et leur terroir',
  "Un livret d'initiation pour bien démarrer",
].join('\n')

export default async function BoxPage() {
  const raw = await client.fetch<Record<string, unknown> | null>(boxPageQuery as string).catch(() => null)
  const page = raw ? mergeSections<BoxPageData>(raw) : null

  return (
   
   
   <main>
      <PageHero
        eyebrow={page?.eyebrow ?? 'Abonnement'}
        title={page?.titre ?? 'La Box'}
        description={page?.description ?? DESCRIPTION_DEFAUT}
        imageUrl={page?.image?.asset?.url}
        largeMobile
      />
      <OffresBox
        titre={page?.offresTitre}
        offres={page?.offres}
        abonnementTitre={page?.abonnementTitre}
        abonnementTexte={page?.abonnementTexte}
      />
      <CommentCaMarche
        titre={page?.commentCaMarcheTitre}
        etape1Texte={page?.etape1Texte}
        etape2Texte={page?.etape2Texte}
        etape2Note={page?.etape2Note}
      />
      <Temoignage temoignages={page?.temoignages} />
      <FAQ titre={page?.faqTitre} questions={page?.faq} />
    </main>
  )
}
