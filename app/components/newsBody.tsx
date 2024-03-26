'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import Head from 'next/head';
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import GraphRenderer from '@/app/components/graph-render/graphRender';
import axios from 'axios'
import { format } from "date-fns";
import FlipBook from '@/app/components/pdfFlipbook/pdfFlipbook';
import ImageSliderComponent from '@/app/components/imageSliderComponent/imageSliderComponent';
import Loader from '@/app/components/Loader/Loader';

import {
    FacebookShareButton,
    FacebookIcon,
    TwitterIcon,
    TwitterShareButton
  } from 'next-share'

  

interface NewsBodyProps {
    lang: Locale;
    newsId: string;
    baseURL: string | undefined;
    page: any
}


const NewsBody: React.FC<NewsBodyProps> = ({ lang, newsId, baseURL, page }) => {

    
    const [item, setItem] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/newsDetail/${newsId}?lang=${lang}`
            );
            setItem(response.data.news);

            // if (response.data.news) {
            //     const { title, bodyImageUrl, headLine } = response.data.news;
            //     document.title = title; 
            //     const ogImageUrl = bodyImageUrl; 
            //     console.log("image", ogImageUrl)
            //     const ogDescription = headLine; 
        
            //     const ogImageMeta = document.querySelector('meta[property="og:image"]');
            //     if (ogImageMeta) {
            //       ogImageMeta.setAttribute("content", ogImageUrl);
            //     }
        
            //     const ogDescriptionMeta = document.querySelector('meta[property="og:description"]');
            //     if (ogDescriptionMeta) {
            //       ogDescriptionMeta.setAttribute("content", ogDescription);
            //     }
            // }

        };

        fetchData();
    }, [lang, newsId, baseURL]);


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
            {/* <Head>
                <meta property="og:title" content={item.title} />
                <meta property="og:image" content={item.bodyImageUrl} />
                <meta property="og:url" content={`https://www.erdenesmongol.mn/mn/${item.id}`} />
                <meta property="twitter:title" content={item.title} />
                <meta property="twitter:image" content={item.bodyImageUrl} />
                <meta property="twitter:url" content={`https://www.erdenesmongol.mn/mn/${item.id}`} />
                <meta property="twitter:description" content={item.headLine} />
            </Head> */}
            <div className="page-wrapper">
                <div className="page-wrapper-inner">
                    <TitleBanner lang={lang} title={item.title}  page={page} baseURL={baseURL}/>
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
                                                <a className="popup-img" target='_blank' href={item.bodyImageUrl} title="Single Sermon">
                                                    <img alt="" src={item.bodyImageUrl} className="img-fluid single-sermon-img b-radius-10" width="100%" height="" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="">
                                    <div className="col-md-12">
                                        <div className="sermon-view-wrapper shadow p-3 mb-5 bg-body rounded">
                                            <div className="row">
                                                <div className="col-md-6 col-6 newsDate">
                                                    <i className="ti-time me-2"></i>
                                                    {format(item.createdDate, "yyyy-MM-dd")}
                                                </div>
                                                
                                                <div className="col-md-6">
                                                    <ul className="sermon-tool-list text-right">
                                                        <li>
                                                            <FacebookShareButton
                                                            url={`https://web.erdenesmongol.mn/mn/news/${item.id}`}
                                                            quote={item.title}
                                                            hashtag={'#erdenesmongol'}
                                                            className="sermon-audio-link"
                                                            >
                                                            <FacebookIcon size={38} round />
                                                            </FacebookShareButton>
                                                        </li>
                                                        <li>
                                                        <TwitterShareButton
                                                            url={`https://erdenesmongol.mn/mn/news/${item.id}`}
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
                                                {item.content.map((item: any) => (
                                                    <div key={item.id}>
                                                        {item.type == "CK_EDITOR"
                                                            ? <div className='htmlRender' style={{listStyle: 'initial'}} dangerouslySetInnerHTML={{ __html: item.body }} />
                                                            : item.type == "PDF"
                                                                ? <div className=''><FlipBook pdfURL={item.pdfFileUrl} /></div>
                                                                : item.type == "SLIDE"
                                                                    ? <ImageSliderComponent imageURLs={item.file} />
                                                                    : item.type == "JSON"
                                                                        ? <GraphRenderer graphType={item.graphType} graphData={item.file} />
                                                                        : ""}
                                                    </div>
                                                ))}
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

export default NewsBody