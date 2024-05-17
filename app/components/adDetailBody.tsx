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
                `${baseURL}/api/ads/${adId}?lang=${lang}`
            );
            setItem(response.data.data);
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
                                                        {/* <li >
                                                            <a href={`https://www.facebook.com/sharer/sharer.php?u=${`https://www.erdenesmongol.mn/mn/news/112`}`}>
                                                                <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="50" height="50" viewBox="0 0 48 48">
                                                                    <path fill="#3F51B5" d="M42,37c0,2.762-2.238,5-5,5H11c-2.761,0-5-2.238-5-5V11c0-2.762,2.239-5,5-5h26c2.762,0,5,2.238,5,5V37z"></path><path fill="#FFF" d="M34.368,25H31v13h-5V25h-3v-4h3v-2.41c0.002-3.508,1.459-5.59,5.592-5.59H35v4h-2.287C31.104,17,31,17.6,31,18.723V21h4L34.368,25z"></path>
                                                                </svg>
                                                            </a>
                                                        </li>
                                                        <li >
                                                            <a href={`https://twitter.com/intent/tweet?url=${`https://www.erdenesmongol.mn/mn/news/112`}`}>
                                                                <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="50" height="50" viewBox="0 0 56 48 ">
                                                                    <path d="M 11 4 C 7.134 4 4 7.134 4 11 L 4 39 C 4 42.866 7.134 46 11 46 L 39 46 C 42.866 46 46 42.866 46 39 L 46 11 C 46 7.134 42.866 4 39 4 L 11 4 z M 13.085938 13 L 21.023438 13 L 26.660156 21.009766 L 33.5 13 L 36 13 L 27.789062 22.613281 L 37.914062 37 L 29.978516 37 L 23.4375 27.707031 L 15.5 37 L 13 37 L 22.308594 26.103516 L 13.085938 13 z M 16.914062 15 L 31.021484 35 L 34.085938 35 L 19.978516 15 L 16.914062 15 z"></path>
                                                                </svg>
                                                            </a>
                                                        </li> */}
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