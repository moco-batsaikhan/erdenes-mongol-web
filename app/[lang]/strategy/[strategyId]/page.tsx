
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React from 'react';
import './style.css'
import axios from 'axios'
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import FlipBook from '@/app/components/pdfFlipbook/pdfFlipbook';
import StrategyDetailBody from '@/app/components/strategyDetailBody';

export default async function Strategy({
  params: { lang, strategyId }
}: {
  params: { lang: Locale, strategyId: string }
}) {
  const { page } = await getDictionary(lang)

  return (
    <>
    <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <StrategyDetailBody lang={lang} strategyId={strategyId} baseURL={process.env.BACKEND_URL} page={page}/>
        </div>
    </div>
    </>
  )
}