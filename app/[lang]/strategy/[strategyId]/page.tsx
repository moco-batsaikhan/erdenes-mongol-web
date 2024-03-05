
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React from 'react';
import './style.css'
import axios from 'axios'
import TitleBanner from '@/app/components/page-title-banner/titleBanner';

export default async function Strategy({
  params: { lang, strategyId }
}: {
  params: { lang: Locale, strategyId: string }
}) {
  const { page } = await getDictionary(lang)

  let item = null;
  try {
    const res = await axios.get(`${process.env.BACKEND_URL}/api/strategy/detail/${strategyId}`);
    item = res.data.data;
} catch (error) {
    console.error("Error fetching item:", error);
}

  return (
    <>
    <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <TitleBanner title={item.title} lang={lang}/>

            <div className="content-wrapper pad-none">
                <div className="content-inner">
                    <section id="contact-section" className="contact-section pad-bottom-none">
                        <div className="container">
                            <div className="row">
                            <div className="col-lg-4">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-eye b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.strategy.vision}</h4>
                                                </div>
                                                <pre className="mb-0 strategy-box-p">{item.vision}</pre>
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
                                                    <h4>{page.strategy.mission}</h4>
                                                </div>
                                                <pre className="mb-0 strategy-box-p">{item.mission}</pre>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-check b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.strategy.slogan}</h4>
                                                </div>
                                                <pre className="mb-0 strategy-box-p">{item.slogan}</pre>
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
                                                    <h4>{page.strategy.purpose}</h4>
                                                </div>
                                                <pre className="mb-0 strategy-box-p">{item.purpose}</pre>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-target b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.strategy.target}</h4>
                                                </div>
                                                <pre className="mb-0 strategy-box-p">{item.target}</pre>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-time b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.strategy.result}</h4>
                                                </div>
                                                <pre className="mb-0 strategy-box-p">{item.result}</pre>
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