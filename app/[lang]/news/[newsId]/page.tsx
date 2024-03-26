import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import type { Metadata, ResolvingMetadata } from 'next'
import './style.css'
import React from 'react';
import NewsBody from '@/app/components/newsBody';

const baseURL= process.env.BACKEND_URL

type Props = {
    params: { newsId: string, lang: string }
    searchParams: { [key: string]: string | string[] | undefined }
  }
   
  export async function generateMetadata(
    { params, searchParams }: Props,
    parent: ResolvingMetadata
  ): Promise<Metadata> {
    const id = params.newsId

    const product = await fetch(`${baseURL}/api/newsDetail/${id}?lang=${params.lang}`).then((res) => res.json())
    const previousImages = (await parent).openGraph?.images || []
   
    return {
      openGraph: {
        images: [product.news.bodyImageUrl, ...previousImages],
        title: product.news.title,
        description: product.news.headLine,
        url: `https://www.erdenesmongol.mn/${params.lang}/news/${id}`,
      },
    }
  }



  
export default async function SectionNews({
    params: { lang, newsId }
}: {
    params: { lang: Locale, newsId: string }
}) {

    const { page } = await getDictionary(lang)

    


    return (
        <>
            <NewsBody lang={lang} newsId={newsId} baseURL={baseURL} page={page}/>
        </>
    )
}