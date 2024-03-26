import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import type { Metadata, ResolvingMetadata } from 'next'
import React from 'react';
import "../../news/[newsId]/style.css"
import AdDetailBody from '@/app/components/adDetailBody';
const baseURL= process.env.BACKEND_URL

type Props = {
    params: { adId: string, lang: string }
    searchParams: { [key: string]: string | string[] | undefined }
  }
   
  export async function generateMetadata(
    { params, searchParams }: Props,
    parent: ResolvingMetadata
  ): Promise<Metadata> {
    const id = params.adId

    const product = await fetch(`${baseURL}/api/ads/${id}?lang=${params.lang}`).then((res) => res.json())
    // const previousImages = (await parent).openGraph?.images || []
   
    return {
      openGraph: {
        // images: [product.data.bodyImageUrl, ...previousImages],
        title: "Ажлын байрны зар",
        description: product.data.title,
        url: `https://www.erdenesmongol.mn/${params.lang}/job-ads/${id}`,
      },
    }
  }



export default async function JobAdsNews({
    params: { lang, adId }
}: {
    params: { lang: Locale, adId: string }
}) {
    const { page } = await getDictionary(lang)

    return (
    <>
        <AdDetailBody lang={lang} adId={adId} baseURL={baseURL} page={page}/>
     </>
    )
}
