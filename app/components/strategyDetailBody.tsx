'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import GraphRenderer from '@/app/components/graph-render/graphRender';
import axios from 'axios'
import { format } from "date-fns";
import FlipBook from '@/app/components/pdfFlipbook/pdfFlipbook';
import ImageSliderComponent from '@/app/components/imageSliderComponent/imageSliderComponent';
import Loader from '@/app/components/Loader/Loader';

interface StrategyDetailBodyProps {
    lang: Locale;
    strategyId: string;
    baseURL: string | undefined;
    page: any
}

const StrategyDetailBody: React.FC<StrategyDetailBodyProps> = ({ lang, strategyId, baseURL, page }) => {
    const [item, setItem] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/strategy/detail/${strategyId}?lang=${lang}`
            );
            setItem(response.data.data);
        };

        fetchData();
    }, [lang, strategyId, baseURL]);


    if (!item) {
        return (
            <div className="page-wrapper">
                <div className="row">
                    <div className="col-md-12">
                        <Loader />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <>
            <TitleBanner title={item.title} lang={lang} page={page} baseURL={baseURL}/>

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
                                                <p className="mb-0 strategy-box-p" dangerouslySetInnerHTML={{ __html: item.vision }}/> 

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
                                                <p className="mb-0 strategy-box-p" dangerouslySetInnerHTML={{ __html: item.mission }}/> 
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="feature-box-wrap about-box relative">
                                        <div className="feature-box-details">
                                            <div className="feature-icon margin-bottom-25">
                                                <span className="ti-cup b-radius-50 d-block"></span>
                                            </div>
                                            <div className="feature-content">
                                                <div className="feature-title relative margin-bottom-10">
                                                    <h4>{page.strategy.value}</h4>
                                                </div>
                                                <p className="mb-0 strategy-box-p" dangerouslySetInnerHTML={{ __html: item.target }}/> 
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
                                                    <h4>{page.strategy['strategy-purpose']}</h4>
                                                </div>
                                                <p className="mb-0 strategy-box-p" dangerouslySetInnerHTML={{ __html: item.purpose }}/> 
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-lg-12'>
                                    <div className=''><FlipBook pdfURL={item.pddFileName} height={870}/></div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    )
}

export default StrategyDetailBody