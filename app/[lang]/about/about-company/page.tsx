
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './style.css'
import React from 'react';
import axios from "axios";
import AboutImage from '@/public/img/about.png'
import AboutImage2 from '@/public/img/about-2.png'
import TitleBanner from '@/app/components/page-title-banner/titleBanner'
import Loader from '@/app/components/Loader/Loader';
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