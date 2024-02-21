import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import '../../main-styles/style.css'
import '../../main-styles/color-styles.css'
import './style.css'
import React from 'react';
import axios from "axios";
import Cover from '../../../../public/img/cover.png'
import TitleBanner from '../../components/page-title-banner/titleBanner'
import TabsComponent from '../../components/tabsComponent'

export default async function Structure({
    params: { lang }
  }: {
    params: { lang: Locale }
  }) {
    const { page } = await getDictionary(lang)
    const res = await axios.get("http://localhost:3000/api/api/company/structures/all");
  const data: any = res.data.data;
  return (
    <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <TitleBanner lang={lang} bgImage={Cover} title={page['about-structure'].title}/>
          <div className="content-wrapper pad-none">
            <div className="content-inner">					
              <section id="section-sermon" className="sermon-section">
                <TabsComponent data={data}/>
              </section>
            </div>
          </div>
        
        </div>
    </div>
  );
};

