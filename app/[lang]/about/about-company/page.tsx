
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import 'bootstrap/dist/css/bootstrap.css';
import '../../main-styles/style.css'
import '../../main-styles/color-styles.css'
import './style.css'
import Image from 'next/image';
import React from 'react';
import AboutImage from '../../../../public/img/about.png'
import AboutImage2 from '../../../../public/img/about-2.png'
import TitleBanner from '../../components/page-title-banner/titleBanner'
import Cover from '../../../../public/img/cover.png'
import CounterSection from '../../components/counter-up/counterUp'


export default async function About({
  params: { lang }
}: {
  params: { lang: Locale }
}) {
  const { page } = await getDictionary(lang)

  return (
    <>
     <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <TitleBanner lang={lang} bgImage={Cover} title={page.about.title}/>
            <div className="content-inner">
            <section id="section-about" className="section-about pad-bottom-none">
                        <div className="container">
                            <div className="row d-flex align-items-center">     
                                <div className="col-lg-6 ps-lg-5">
                                    <div className="about-wrap relative">
                                        <div className="about-wrap-inner">
                                            <div className="about-wrap-details">
                                                <div className="text-center">
                                                    <div className="about-img">
                                                        <Image src={AboutImage} className="ct-br-img" alt="about-img"/>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                        <div className="about-img-overflow">
                                            <Image src={AboutImage2} className="ct-br-img2" alt="about-img"/>
                                        </div>
                                    
                                </div>  
                                <div className="col-lg-6">
                                    <div className="title-wrap margin-bottom-25">
                                        <div className="section-title">
                                            <span className="sub-title theme-color text-uppercase">About Us</span>
                                            <h2 className="section-title margin-top-5">We are Taking Small Steps to Make Earth Better Planet</h2>
                                            <span className="border-bottom"></span>
                                        </div>
                                        <div className="pad-top-15">
                                            <p className="margin-bottom-20">We are Zegen the holy place. We have churches in Six more locations. We invite you all to praise the Lord Jesus. Our Zegen Church Website Theme has all features that your church website needs. We are Zegen the holy place. We have churches in Six more locations. We invite you all to praise the Lord Jesus. Our Zegen Church Website Theme has all features that your church website needs. We are Zegen the holy place. We have churches in Six more locations. We invite you all to praise the Lord Jesus. Our Zegen Church Website Theme has all features that your church website needs. We are Zegen the holy place. We have churches in Six more locations. We invite you all to praise the Lord Jesus. Our Zegen Church Website Theme has all features that your church website needs. We are Zegen the holy place. We have churches in Six more locations. We invite you all to praise the Lord Jesus. Our Zegen Church Website Theme has all features that your church website needs. We are Zegen the holy place. We have churches in Six more locations. We invite you all to praise the Lord Jesus. Our Zegen Church Website Theme has all features that your church website needs. We are Zegen the holy place. We have churches in Six more locations. We invite you all to praise the Lord Jesus. Our Zegen Church Website Theme has all features that your church website needs. We are Zegen the holy place. We have churches in Six more locations. We invite you all to praise the Lord Jesus. Our Zegen Church Website Theme has all features that your church website needs.</p>
										</div>
										

                                    </div>																										
                                </div>
                                
                            </div>
                        </div>
                    </section>
              <CounterSection/>
                    <section id="feature-section" className="feature-section pad-top-50">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-4">
									<div className="feature-box-wrap about-box relative">
										<div className="feature-box-details">
											<div className="feature-icon margin-bottom-25">
												<span className="ti-settings b-radius-50 d-block"></span>
											</div>
											<div className="feature-content">
												<div className="feature-title relative margin-bottom-10">
													<h4>Daily Prayers</h4>
												</div>
												<p className="mb-0">In Zegen you will feel divinity, piety, goodness, faith or right beliefs.</p>
											</div>
										</div>
									</div>
                                </div>
                                <div className="col-lg-4">
									<div className="feature-box-wrap about-box relative">
										<div className="feature-box-details">
											<div className="feature-icon margin-bottom-25">
												<span className="ti-email b-radius-50 d-block"></span>
											</div>
											<div className="feature-content">
												<div className="feature-title relative margin-bottom-10">
													<h4>Our Mission</h4>
												</div>
												<p className="mb-0">In Zegen you will feel divinity, piety, goodness, faith or right beliefs.</p>
											</div>
										</div>
									</div>
                                </div>
                                <div className="col-lg-4">
									<div className="feature-box-wrap about-box relative">
										<div className="feature-box-details">
											<div className="feature-icon margin-bottom-25">
												<span className="ti-check-box b-radius-50 d-block"></span>
											</div>
											<div className="feature-content">
												<div className="feature-title relative margin-bottom-10">
													<h4>Our Vision</h4>
												</div>
												<p className="mb-0">In Zegen you will feel divinity, piety, goodness, faith or right beliefs.</p>
											</div>
										</div>
									</div>
								</div>
                                <div className="col-lg-12">
									<div className="feature-box-wrap about-box relative">
										<div className="feature-box-details">
											<div className="feature-icon margin-bottom-25">
												<span className="ti-settings b-radius-50 d-block"></span>
											</div>
											<div className="feature-content">
												<div className="feature-title relative margin-bottom-10">
													<h4>Daily Prayers</h4>
												</div>
												<p className="mb-0">In Zegen you will feel divinity, piety, goodness, faith or right beliefs.</p>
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
    </>
  )
}