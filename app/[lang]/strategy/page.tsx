
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React, { Key } from 'react';
import TitleBanner from '@/app/components/page-title-banner/titleBanner'
import StrategysBody from '@/app/components/strategysBody';

export default async function StrategySection({
  params: { lang }
}: {
  params: { lang: Locale}
}) {
  const { page, buttons } = await getDictionary(lang)

  return (
    <>
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <TitleBanner lang={lang} title={page.strategy.title} page={page} baseURL={process.env.BACKEND_URL}/>
          <div className="content-inner">
            <div className="content-wrapper pad-none">
              <div className="content-inner">
                <section id="blog-section" className="blog-section pad-bottom-70">
                  <div className="container">
                    <div className="blog-main-wrap blog-grid masonry-grid-default">
                      <div className="row">
                        <div className="col-lg-12">
                          <StrategysBody lang={lang} page={page} buttons={buttons} baseURL={process.env.BACKEND_URL}/>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}