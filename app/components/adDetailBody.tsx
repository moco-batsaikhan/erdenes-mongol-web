'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import axios from 'axios'
import { format } from "date-fns";
import Loader from '@/app/components/Loader/Loader';
import {
    FacebookShareButton,
    FacebookIcon,
    TwitterIcon,
    TwitterShareButton
  } from 'next-share'
import Head from 'next/head';

interface AdDetailBodyProps {
    lang: Locale;
    adId: string;
    baseURL: string | undefined;
    page: any
}

const AdDetailBody: React.FC<AdDetailBodyProps> = ({ lang, adId, baseURL, page }) => {
    const [item, setItem] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/ads/${adId}`
            );
            setItem(response.data.data);

            if (response.data) {
                const { title, bodyImageUrl } = response.data.data;
                // document.title = title; 
                const ogImageUrl = bodyImageUrl; 
                const ogDescription = title; 
        
                const ogImageMeta = document.querySelector('meta[property="og:image"]');
                if (ogImageMeta) {
                  ogImageMeta.setAttribute("content", ogImageUrl);
                }
        
                const ogDescriptionMeta = document.querySelector('meta[property="og:description"]');
                if (ogDescriptionMeta) {
                  ogDescriptionMeta.setAttribute("content", ogDescription);
                }
            }
        };

        fetchData();
    }, [lang, adId, baseURL]);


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
            <Head>
                <meta property="og:title" content={item.title} />
                <meta property="og:image" content={item.bodyImageUrl} />
            </Head>
            <div className="page-wrapper">
                <div className="page-wrapper-inner">
                    <TitleBanner lang={lang} title={item.title} page={page} baseURL={baseURL}/>
                </div>
            </div>
            <div className="content-wrapper pad-none">
                <div className="content-inner">
                    <section id="single-sermon" className="single-sermon pad-bottom-80">
                        <div className="container" >
                            <div className="single-sermon-wrap">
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
                                                            <FacebookShareButton
                                                            url={`https://web.erdenesmongol.mn/mn/job-ads/${item.id}`}
                                                            quote={'next-share is a social share buttons for your next React apps.'}
                                                            hashtag={'#erdenesmongol'}
                                                            className="sermon-audio-link"
                                                            >
                                                            <FacebookIcon size={38} round />
                                                            </FacebookShareButton>
                                                        </li>
                                                        <li>
                                                        <TwitterShareButton
                                                            url={`https://web.erdenesmongol.mn/mn/job-ads/${item.id}`}
                                                            className="sermon-pdf-link"
                                                            >
                                                            <TwitterIcon size={38} round />
                                                            </TwitterShareButton>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='col-md-12'>
                                            <div className='contentContainer' >
                                                <div className='htmlRender' dangerouslySetInnerHTML={{ __html: item.body }} />
                                                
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

export default AdDetailBody