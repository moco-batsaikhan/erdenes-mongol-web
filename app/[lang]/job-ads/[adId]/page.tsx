import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React from 'react';
import "../../news/[newsId]/style.css"
import AdDetailBody from '@/app/components/adDetailBody';

export default async function JobAdsNews({
    params: { lang, adId }
}: {
    params: { lang: Locale, adId: string }
}) {
    const { page } = await getDictionary(lang)

    return (
    <>
        <AdDetailBody lang={lang} adId={adId} baseURL={process.env.BACKEND_URL} page={page}/>
     </>
    )
}
