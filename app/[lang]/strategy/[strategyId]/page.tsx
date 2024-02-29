
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React from 'react';
import './style.css'
import TitleBanner from '@/app/components/page-title-banner/titleBanner';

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
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-flag b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.about.slogan}</h4>
                                                </div>
                                                <p className="mb-0"></p>
                                            </div>
                                        </div>
                                    </div>
								</div>
                                <div className="col-lg-4">
									<div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-flag b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.about.slogan}</h4>
                                                </div>
                                                <p className="mb-0"></p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-flag b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.about.slogan}</h4>
                                                </div>
                                                <p className="mb-0"></p>
                                            </div>
                                        </div>
                                    </div>
								</div>
                                <div className="col-lg-12">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-flag b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.about.slogan}</h4>
                                                </div>
                                                <p className="mb-0"></p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-flag b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.about.slogan}</h4>
                                                </div>
                                                <p className="mb-0"></p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-flag b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.about.slogan}</h4>
                                                </div>
                                                <p className="mb-0"></p>
                                            </div>
                                        </div>
                                    </div>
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