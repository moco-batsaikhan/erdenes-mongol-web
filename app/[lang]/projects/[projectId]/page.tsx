import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React from 'react';
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import axios from 'axios'
import { format } from "date-fns";
import "./style.css"
import Loader from '@/app/components/Loader/Loader';

export default async function ProjectDetail({
    params: { lang, projectId }
}: {
    params: { lang: Locale, projectId: string }
}) {
    let item = null;
    try {
        console.log("lang", lang)
        const res = await axios.get(`${process.env.BACKEND_URL}/api/map-data/${projectId}?lang=${lang}`);
        item = res.data.data;
    } catch (error) {
        console.error("Error fetching item:", error);
    }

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
                    <TitleBanner lang={lang} title={item.name} />
                </div>
            </div>
            <div className="content-wrapper pad-none">
                <div className="content-inner">
                    <section id="single-sermon" className="single-sermon pad-bottom-80">
                        <div className="container" >
                            <div className="single-sermon-wrap">
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="zoom-gallery">
                                            <div className="sermons-thumb relative">
                                                <a className="popup-img" target='_blank' href={item.imageUrl} title="Single Sermon">
                                                    <img src={item.imageUrl} className="img-fluid single-sermon-img b-radius-10" width="100%" height="" alt="sermons-img" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="">
                                    <div className="col-md-12">
                                        <div className="sermon-view-wrapper shadow p-3 mb-5 bg-body rounded">
                                            <div className="row">
                                                <div className="col-md-6 newsDate">
                                                    <i className="ti-time me-2"></i>
                                                    {format(item.createdAt, "yyyy-MM-dd")}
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
