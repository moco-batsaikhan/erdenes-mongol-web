'use client'
import axios from "axios";
import Image from 'next/image';
import { Locale } from "@/i18n.config";
import { useEffect, useState } from "react";
import Loader from "../Loader/Loader";
import AboutImage from '@/public/img/about.png'
import AboutImage2 from '@/public/img/about-2.png'
import CounterSection from '@/app/components/counter-up/counterUp'
import TitleBanner from "../page-title-banner/titleBanner";



export default function ABoutCompany({
  baseURL,
  lang,
  page
}: {
  baseURL: string | undefined;
  lang: Locale,
  page: any
}) 

{

  const [data, setData] = useState<any | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/about-us/about-company?lang=${lang}`
      );
      setData(response.data.data);
    };

    fetchData();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);



    return  (
    <>
        <TitleBanner lang={lang}  title={page.about.title} page={page} baseURL={baseURL}/>

        {data ? (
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
                        <div className="col-lg-6 justify-about">
                            <div className="title-wrap margin-bottom-25">
                                <div className="section-title">
                                    <span className="sub-title theme-color text-uppercase">{page.about.title}</span>
                                    <span className="border-bottom"></span>
                                </div>
                                <div className="pad-top-15">
                                    <p className="margin-bottom-20">{data.description}</p>
                                </div>
                                

                            </div>																										
                        </div>
                        
                    </div>
                </div>
            </section>
            <CounterSection item={data} page={page}/>
            <section id="feature-section" className="feature-section pad-top-50">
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
                                            <h4>{page.about.vision}</h4>
                                        </div>
                                        {isMobile ? (<p className="mobileText">{data.vision}</p>)
                                        :<pre className="mb-0 box-size">{data.vision}</pre> }
                                        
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
                                            <h4>{page.about.mission}</h4>
                                        </div>
                                        {isMobile ? (<p className="mobileText">{data.principles}</p>)
                                        :<pre className="mb-0 box-size">{data.principles}</pre> }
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
                                            <h4>{page.about.value}</h4>
                                        </div>
                                        {isMobile ? (<p className="mobileText">{data.value}</p>)
                                        :<pre className="mb-0 box-size">{data.value}</pre> }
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
                                            <h4>{page.about.strategyPurpose}</h4>
                                        </div>
                                        {isMobile ? (<p className="mobileText">{data.strategyPurpose}</p>)
                                        :<pre className="mb-0 box-size">{data.strategyPurpose}</pre> }
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </section>
            
        </div>
        ) : (
            <Loader/>
        )}
    </>
    ) 
}