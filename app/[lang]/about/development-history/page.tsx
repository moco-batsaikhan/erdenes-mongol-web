import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './style.css'
import React from 'react';
import History from '@/app/components/development-history/developmentHistory';
import TitleBanner from '@/app/components/page-title-banner/titleBanner'

export default async function DevelopmentHistory({
    params: { lang }
  }: {
    params: { lang: Locale }
  }) {
  const { page } = await getDictionary(lang)
  const baseURl = process.env.BACKEND_URL;


  return (
    <div className="page-wrapper">
        <div className="page-wrapper-inner">
        <TitleBanner lang={lang}  title={page['development-history'].title} page={page} baseURL={process.env.BACKEND_URL}/>

          <div className="content-wrapper pad-none">
            <div className="content-inner">
              <section id="team-section" className="team-section pad-top-120 pad-bottom-70">
                <h2 className="screen-reader-text">Team</h2>
                <div className="container">
                  <div className="row">
                    <div className="col-md-12">
                      <div className='center'>
                        <History baseURL={baseURl}/>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
    </div>
  );
};

