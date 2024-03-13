import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './style.css'
import React from 'react';
import NewsBody from '@/app/components/newsBody';


export default async function SectionNews({
    params: { lang, newsId }
}: {
    params: { lang: Locale, newsId: string }
}) {

    const { page } = await getDictionary(lang)


    return (
        <>
            <NewsBody lang={lang} newsId={newsId} baseURL={process.env.BACKEND_URL} page={page}/>
        </>
    )
}