
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './style.css'
import Image from 'next/image';
import React from 'react';
import axios from "axios";
import AboutImage from '@/public/img/about.png'
import AboutImage2 from '@/public/img/about-2.png'
import TitleBanner from '@/app/components/page-title-banner/titleBanner'
import CounterSection from '@/app/components/counter-up/counterUp'
import Loader from '@/app/components/Loader/Loader';


export default async function About({
  params: { lang }
}: {
  params: { lang: Locale }
}) {
  const { page } = await getDictionary(lang)

  const res = await axios.get(`${process.env.BACKEND_URL}/api/about-us/about-company?lang=${lang}`);
  console.log(res.data)
  const data: any = res.data.data;

  if (!data) {
    return (
        <div className="page-wrapper">
            <div className="row">
                <div className="col-md-12">
                    <Loader/>;
                </div>
            </div>
        </div>
    )
  }

  return (
    <>
     <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <TitleBanner lang={lang}  title={page.about.title}/>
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
                                                        <img src={data.imageUrl} className="ct-br-img" alt="about-img"/>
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
                                            <span className="sub-title theme-color text-uppercase">{page.about.title}</span>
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
              <CounterSection item={data} />
                    <section id="feature-section" className="feature-section pad-top-50">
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
                                                    <h4>{page.about.purpose}</h4>
                                                </div>
                                                <p className="mb-0">{data.purpose}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-eye b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.about.vision}</h4>
                                                </div>
                                                <p className="mb-0">{data.vision}</p>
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
                                                <p className="mb-0">{data.slogan}</p>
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
                                                    <h4>{page.about.principles}</h4>
                                                </div>
                                                <p className="mb-0">{data.principles}</p>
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