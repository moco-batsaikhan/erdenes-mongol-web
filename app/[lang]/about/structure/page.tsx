import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import '../../main-styles/style.css'
import '../../main-styles/color-styles.css'
import './style.css'
import React from 'react';
import Cover from '../../../../public/img/cover.png'
import TitleBanner from '../../components/page-title-banner/titleBanner'
import Sidebar from '../../components/sidebar/sidebar'
import Logo from '../../../../public/img/Logo.png'
import Image from 'next/image'

export default async function Structure({
    params: { lang }
  }: {
    params: { lang: Locale }
  }) {
    const { page } = await getDictionary(lang)
  return (
    <div className="page-wrapper">
        <div className="page-wrapper-inner">
        <TitleBanner lang={lang} bgImage={Cover} title={page['about-team'].title}/>
            <div className="content-wrapper pad-none">
                <div className="content-inner">					
                    <section id="section-sermon" className="sermon-section">
                        <div className="container">
							<div className="sermon-main-wrap sermon-list sermon-grid-2">
								<div className="row">
                                    <div className="col-lg-4 pe-5 px-sm-15">
                                        <div className="sidebar left-sidebar">
                                            <Sidebar/>
                                        </div>
                                    </div>
                                    <div className="col-lg-8">
										<div className="row">
											<div className="col-md-12">
                                                <div className="events-inner">
                                                    <div className="events-item">
                                                        <div className="media">
                                                            <div className="event-date me-4"><Image src={Logo} className="company-logo" alt="Contact Map"/><span className="company-name">"Эрдэнэс Монгол" ХХК</span>
                                                            </div>
                                                            <div className="media-body align-self-center">
                                                                <div className="event-content">
                                                                    <div className="event-title"><h5><a href="event-details.html">Хаяг</a></h5>
                                                                    <span className="company-locate">Монгол Улс, Улаанбаатар хот 14240, Сүхбаатар дүүрэг 1-р хороо, Чингисийн өргөн чөлөө-15, Моннис Таур 14, 15 давхар</span>
                                                                    </div>
                                                                    <div className="contacts">
                                                                    <div className='contact-wrap'>
                                                                        <p>Веб сайт:</p>
                                                                        <span>www.erdenesmongol.mn</span>
                                                                    </div>
                                                                    <div className='contact-wrap'>
                                                                        <p>Хаяг:</p>
                                                                        <span>7555 3399</span>
                                                                    </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
											</div>
                                            <div className="col-md-12">
                                                test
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
  );
};

