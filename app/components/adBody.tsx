'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import axios from 'axios'
import Link from "next/link";
import { format } from "date-fns";
import Loader from '@/app/components/Loader/Loader';
import Pagination from './pagination/pagination';
import TitleBanner from './page-title-banner/titleBanner';

interface AdBodyProps {
    lang: Locale;
    baseURL: string | undefined;
    page: any,
    buttons: any,
    currentPage: any
}

const AdBody: React.FC<AdBodyProps> = ({ lang, baseURL, page, currentPage, buttons }) => {
    const [data, setData] = useState<any>(null);
    const [pageSize, setPageSize] = useState<any>(null);
	const currentDate = new Date();


    
    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/job-ads?page=${currentPage}&lang=${lang}`
            );
            setPageSize( Math.ceil(response.data.count / response.data.pagesize))

            setData(response.data);
        };

        fetchData();
    }, [lang, baseURL, currentPage]);


    if (!data) {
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
        <TitleBanner lang={lang} title={page['job-ads'].title} page={page} baseURL={baseURL}/>

        <div className="content-wrapper pad-none">
            <div className="content-inner">
                <div className="content-wrapper pad-none">
                    <div className="content-inner">
                        <section id="section-sermon" className="sermon-section">
                            <div className="container">
                                <div className="sermon-main-wrap sermon-list sermon-grid-2">
                                    <div className="">
                                        <div className="">
                                            <div className="">
                                                <div className="">
                                                    {data.data && data.data.length > 0 ? (
                                                        <div className='row'>
                                                            {data.data.map(
                                                                (item: any, index: Key | null | undefined) => (
                                                                    <div key={index} className='col-md-6'>
                                                                        <div className=" mx-2  media sermon-inner margin-bottom-40 pad-tb-none relative" key={index}>
                                                                            <div className="media-body pad-tb-20">
                                                                                <div className="sermon-details">
                                                                                    <div className="sermon-title">
                                                                                        <h4 className="margin-bottom-10"><a href="#" className="sermon-name">{item.title}</a></h4>
                                                                                    </div>
                                                                                    <div className="sermon-info mt-2 mb-3 pb-1">
                                                                                        <span className='me-2'>{page['job-ads'].deadlineDesc}</span>
                                                                                        <a href="#">{format(item.applicationDeadline, "yyyy-MM-dd")}</a>
                                                                                        {new Date(item.applicationDeadline) < new Date(currentDate) ? 
                                                                                        <div className='closed'>{page['job-ads'].expired}</div> 
                                                                                        : ''}
                                                                                    </div>
                                                                                    <div className="sermon-excerpt margin-bottom-30 ">
                                                                                    <ul>
                                                                                            <li className='text-cont'>
                                                                                                <span>{page['job-ads'].job}:</span>
                                                                                                <p>{item.profession}</p>
                                                                                            </li>
                                                                                        </ul>
                                                                                        
                                                                                    </div>
                                                                                </div>
                                                                                <div className="post-meta bottom-meta margin-top-10">
                                                                                    <div className="sermon-link">
                                                                                        <Link href={`/${lang}/job-ads/${item.id}`} className="link theme-color">{buttons.more}</Link>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )
                                                            )}
                                                        </div>
                                                    ) :
                                                        <div className='row text-center'> <h3 className=''>Ажлын байрны зар олдсонгүй</h3></div>
                                                    }
                                                </div>
                                            <Pagination currentPage={currentPage} totalPages={pageSize} buttons={buttons} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default AdBody