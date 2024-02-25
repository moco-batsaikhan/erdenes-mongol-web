import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React from 'react';
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import axios from 'axios'
import { format } from "date-fns";
import "../../news/[newsId]/style.css"

export default async function JobAdsNews({
    params: { lang, adId }
}: {
    params: { lang: Locale, adId: string }
}) {
    let item = null;
    try {
        const res = await axios.get(`${process.env.BACKEND_URL}/api/job-ads/${adId}`);
        item = res.data.data;
    } catch (error) {
        console.error("Error fetching item:", error);
    }

    return (
        <>
            {item && Object.keys(item).length > 0 ? (
                <div>
                    <div className="page-wrapper">
                        <div className="page-wrapper-inner">
                            <TitleBanner lang={lang} title={item[0].title} />
                        </div>
                    </div>
                    <div className="content-wrapper pad-none">
                        <div className="content-inner">
                            <section id="single-sermon" className="single-sermon pad-bottom-80">
                                <div className="container">
                                    <div className="single-sermon-wrap">
                                        <div className="row">
                                            <div className="col-md-12">
                                                <div className="sermon-view-wrapper">
                                                    <div className="row">
                                                        <div className="col-md-6 newsDate">
                                                            <i className="ti-time me-2"></i>
                                                            {format(item[0].createdAt, "yyyy-MM-dd") }
                                                        </div>
                                                        <div className="col-md-6">
                                                            <ul className="sermon-tool-list text-right">
                                                                <li>
                                                                    <a href="images/sermons/sample-audio.mp3" className="sermon-audio-link" title="Audio" download><i className="ti-facebook"></i></a>
                                                                </li>
                                                                <li>
                                                                    <a href="images/sermons/sample-pdf.pdf" className="sermon-pdf-link" title="PDF" download><i className="ti-twitter"></i></a>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='col-md-12'>
                                                    <div className='contentContainer' >
                                                        <div dangerouslySetInnerHTML={{ __html: item[0].body }} />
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
            ) : null}
        </>
    )
}
