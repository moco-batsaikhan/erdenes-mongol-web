
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React, { Key } from 'react';
import TitleBanner from '@/app/components/page-title-banner/titleBanner'
import NewsBox from '@/app/components/news-box/newsBox'
import axios from 'axios';
import Loader from '@/app/components/Loader/Loader';
import "./style.css"
import Pagination from '@/app/components/pagination/pagination';
import NewsSectionBody from '@/app/components/newsSectionBody';



type Props = {
  params: { lang: Locale, newsTypeId: string },
  searchParams: { [key: string]: string | string[] | undefined },
}


export default async function SectionSidebar(props: Props) {
  const newsTypeId = props.params.newsTypeId;
  const lang = props.params.lang;
  const currentPage = props.searchParams.page ? props.searchParams.page as any : 1;
  const title = props.searchParams.title ? props.searchParams.title as any : "Мэдээ мэдээлэл"
  const { buttons, page } = await getDictionary(lang)

  return (
    <>
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <NewsSectionBody lang={lang} page={page} baseURL={process.env.BACKEND_URL} currentPage={currentPage} buttons={buttons} newsTypeId={newsTypeId} title={title}/>
        </div>
      </div>
    </>
  )
}