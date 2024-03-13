import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './style.css'
import React, { Key } from 'react';
import TitleBanner from '@/app/components/page-title-banner/titleBanner'
import EmployeeBody from '@/app/components/aboutEmployeeBody';



type Props = {
  params: { lang: Locale },
  searchParams: { [key: string]: string | string[] | undefined },
}

export default async function AboutEmployee(props:Props) {
  const lang = props.params.lang;
  const { page,buttons } = await getDictionary(lang);
  const currentPage = props.searchParams.page ? props.searchParams.page as any : 1;

  return (
    <div className="page-wrapper">
      <div className="page-wrapper-inner">
        <TitleBanner lang={lang} title={page['about-employees'].title} page={page} baseURL={process.env.BACKEND_URL}/>

        <div className="content-wrapper pad-none">
          <div className="content-inner">
              <EmployeeBody lang={lang} page={page} baseURL={process.env.BACKEND_URL} currentPage={currentPage} buttons={buttons}/>
          </div>
        </div>
      </div>
    </div>
  );
};

