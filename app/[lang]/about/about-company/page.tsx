
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './style.css'
import React from 'react';
import ABoutCompany from '@/app/components/about-us/compnay';


export default async function About({
  params: { lang }
}: {
  params: { lang: Locale }
}) {
  const { page } = await getDictionary(lang)

  return (
    <>
     <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <ABoutCompany page={page} baseURL={process.env.BACKEND_URL} lang={lang} />		
        </div>
    </div>
    </>
  )
}