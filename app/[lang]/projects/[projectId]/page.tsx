
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './style.css'
import React from 'react';
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import GraphRenderer from '@/app/components/graph-render/graphRender';
import axios from 'axios'
import { format } from "date-fns";
import FlipBook from '@/app/components/pdfFlipbook/pdfFlipbook';
import ImageSliderComponent from '@/app/components/imageSliderComponent/imageSliderComponent';
import Loader from '@/app/components/Loader/Loader';

interface HtmlRendererProps {
    htmlContent: string;
}

export default async function SectionNews({
    params: { lang, projectId }
}: {
    params: { lang: Locale, projectId: string }
}) {
    const { page } = await getDictionary(lang)

    const res = await axios.get(`${process.env.BACKEND_URL}/api/map-data/${projectId}?lang=${lang}`);

    const item: any = res.data.data;

    console.log("news", res.data)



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
            <div className="page-wrapper">
                <div className="page-wrapper-inner">
                    <TitleBanner lang={lang} title={item.title} />
                </div>
            </div>
            <div className="content-wrapper pad-none">
                <div className="content-inner">
                    <section id="single-sermon" className="single-sermon pad-bottom-80">
                        <div className="container">
                            <div className="single-sermon-wrap">
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="zoom-gallery">
                                            <div className="sermons-thumb relative">
                                                <a className="popup-img" target='_blank' href={item.bodyImageUrl} title="Single Sermon">
                                                    <img src={item.imageUrl} className="img-fluid single-sermon-img b-radius-10" width="1170" height="694" alt="sermons-img" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="sermon-view-wrapper">
                                            <div className="row">
                                                <div className="col-md-6 newsDate">
                                                    <i className="ti-time me-2"></i>
                                                </div>
                                                <div className="col-md-6">
                                                    <ul className="sermon-tool-list text-right">
                                                        <li>
                                                            <a href="#" className="sermon-audio-link" title="Audio" download><i className="ti-facebook"></i></a>
                                                        </li>
                                                        <li>
                                                            <a href="#" className="sermon-pdf-link" title="PDF" download><i className="ti-twitter"></i></a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='col-md-12'>
                                            <div className='contentContainer' >
                                                
                                             <div dangerouslySetInnerHTML={{ __html: item.body }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    )
}