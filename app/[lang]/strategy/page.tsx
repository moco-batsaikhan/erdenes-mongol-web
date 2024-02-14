
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import '../main-styles/style.css'
import '../main-styles/color-styles.css'
import React from 'react';
import TitleBanner from '../components/page-title-banner/titleBanner';
import AboutBox from '../components/about-box/aboutBox';

export default async function Strategy({
  params: { lang }
}: {
  params: { lang: Locale }
}) {
  const { page } = await getDictionary(lang)

  return (
    <>
    <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <TitleBanner title={page.contact.title} lang={lang}/>

            <div className="content-wrapper pad-none">
                <div className="content-inner">
                    <section id="contact-section" className="contact-section pad-bottom-none">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-4">
                                    <AboutBox/>
                                </div>
                                <div className="col-lg-4">
									<AboutBox/>
                                </div>
                                <div className="col-lg-4">
                                    <AboutBox/>
								</div>
                                <div className="col-lg-12">
                                    <AboutBox/>
                                </div>
                                <div className="col-lg-12">
                                    <AboutBox/>
                                </div>
                                <div className="col-lg-12">
                                    <AboutBox/>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}