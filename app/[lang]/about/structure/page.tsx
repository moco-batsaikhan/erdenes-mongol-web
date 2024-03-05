import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './style.css'
import React from 'react';
import axios from "axios";
import TabsComponent from '@/app/components/tabsComponent';
import TitleBanner from '@/app/components/page-title-banner/titleBanner'

type Props = {
  params: { lang: Locale },
  searchParams: { [key: string]: string | string[] | undefined },
}

export default async function Structure(props: Props) {
  const lang = props.params.lang;
  const indx = props.searchParams.itemId ? props.searchParams.itemId as any : 0;
  const { page } = await getDictionary(lang)
  const res = await axios.get(`${process.env.BACKEND_URL}/api/company/structures/all?lang=${lang}`);
  const data: any = res.data.data;
  return (
    <div className="page-wrapper">
      <div className="page-wrapper-inner">
        <TitleBanner lang={lang} title={page['about-structure'].title} />
        <div className="content-wrapper pad-none">
          <div className="content-inner">
            <section id="section-sermon" className="sermon-section">
              <TabsComponent data={data} lang={lang} indx={indx} />
            </section>
          </div>
        </div>

      </div>
    </div>
  );
};

