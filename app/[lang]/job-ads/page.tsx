import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import '../main-styles/style.css'
import '../main-styles/color-styles.css'
import './style.css'
import React from 'react';
import Cover from '../../../public/img/cover.png'
import TitleBanner from '../components/page-title-banner/titleBanner'
import Pagination from '../components/pagination/pagination'

export default async function JobAds({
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
                <div className="content-wrapper pad-none">
                <div className="content-inner">					
                    <section id="section-sermon" className="sermon-section">
                        <div className="container">
							<div className="sermon-main-wrap sermon-list sermon-grid-2">
								<div className="row">
									<div className="col-lg-12">
										<div className="row">
											
											
											<div className="col-md-12">
												<div className="media sermon-inner margin-bottom-40 pad-tb-none relative">
													
													<div className="media-body pad-tb-20">
														<div className="sermon-details">
															<div className="sermon-title">
																<h4 className="margin-bottom-10"><a href="sermon-details.html" className="sermon-name">Sunday Sermon from the Church</a></h4>
															</div>
															<div className="sermon-info mt-2 mb-3 pb-1">
																<ul>
																	<li>
																		<span className="title">Sermon By:</span> <a href="#">Jackson West</a>, <a href="#">Jeffery Edwards</a>
																	</li>
																	<li>
																		<span className="title">Categories:</span> <a href="#">God</a>, <a href="#">Holiday</a>
																	</li>
																	<li>
																		<a href="#"><i className="ti-time me-2"></i>Nov 19, 2019</a>
																	</li>
																</ul>
															</div>
															<div className="sermon-excerpt margin-bottom-30">
																<p>Our team of regulars and part-time volunteers is committed to helping others. Our ministries provide sensible solutions for the people. Mauris id enim id purus</p>
															</div>
														</div>													
														<div className="post-meta bottom-meta margin-top-20">
															<div className="sermon-link">
																<a target="_blank" href="sermon-details.html" className="link theme-color">Read More</a>
															</div>
														</div>
													</div>	
												</div>
											</div>
                                    		<Pagination/>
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
        </div>
    </div>
  );
};

