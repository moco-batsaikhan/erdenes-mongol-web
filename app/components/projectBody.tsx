'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import axios from 'axios'

import Loader from '@/app/components/Loader/Loader';
import { format } from "date-fns";
import {
    FacebookShareButton,
    FacebookIcon,
    TwitterIcon,
    TwitterShareButton
  } from 'next-share'
import Head from 'next/head';

interface ProjectBodyProps {
    lang: Locale;
    baseURL: string | undefined;
    page: any
    projectId: string
}

const ProjectBody: React.FC<ProjectBodyProps> = ({ lang, baseURL, page, projectId }) => {
    const [item, setItem] = useState<any>(null);


    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/map-data/${projectId}?lang=${lang}`
            );
            setItem(response.data);

            if (response.data.data) {
                const { name, imageUrl } = response.data.data;
                const ogImageUrl = imageUrl; 
                const ogDescription = name; 
        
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
    }, [lang, baseURL, projectId]);

    console.log()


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

    if (!item.data) {
        return (
            <div className="page-wrapper">
                <div className="row">
                    <div className="col-md-12">
                        <h2>{page['not-found'].title}</h2>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <>
            <Head>
                <meta property="og:title" content={item.name} />
                <meta property="og:image" content={item.imageUrl} />
            </Head>
            <div className="page-wrapper">
                <div className="page-wrapper-inner">
                    <TitleBanner lang={lang} title={item.data.name} page={page} baseURL={baseURL}/>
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
                                                <a className="popup-img" target='_blank' href={item.data.imageUrl} title="Single Sermon">
                                                    <img src={item.data.imageUrl} className="img-fluid single-sermon-img b-radius-10" width="100%" height="" alt="sermons-img" />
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
                                                    {format(item.data.createdAt, "yyyy-MM-dd")}
                                                </div>
                                                <div className="col-md-6">
                                                    <ul className="sermon-tool-list text-right">
                                                    <li>
                                                            <FacebookShareButton
                                                            url={`https://web.erdenesmongol.mn/mn/projects/${item.id}`}
                                                            quote={item.title}
                                                            hashtag={'#erdenesmongol'}
                                                            className="sermon-audio-link"
                                                            >
                                                            <FacebookIcon size={38} round />
                                                            </FacebookShareButton>
                                                        </li>
                                                        <li>
                                                        <TwitterShareButton
                                                            url={`https://erdenesmongol.mn/mn/projects/${item.id}`}
                                                            title={item.title}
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
                                                <div className='htmlRender' dangerouslySetInnerHTML={{ __html: item.data.body }} />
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

export default ProjectBody