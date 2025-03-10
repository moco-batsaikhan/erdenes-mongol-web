'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import axios from 'axios'
import Loader from '@/app/components/Loader/Loader';
import Pagination from './pagination/pagination';
import TitleBanner from './page-title-banner/titleBanner';
import NewsBox from './news-box/newsBox';

interface NewsSectionBodyProps {
    lang: Locale;
    baseURL: string | undefined;
    page: any,
    buttons: any,
    currentPage: any
    newsTypeId: any
    title: string
}

const NewsSectionBody: React.FC<NewsSectionBodyProps> = ({ lang, baseURL, page, currentPage, buttons, newsTypeId, title}) => {
    const [data, setData] = useState<any>(null);
    const [pageSize, setPageSize] = useState<any>(null);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    
    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/news/${newsTypeId}?lang=${lang}&page=${currentPage}&search=${debouncedSearch}`
            );
            setPageSize( Math.ceil(response.data.count / response.data.pagesize))
            setData(response.data);
            
        };

        fetchData();
    }, [lang, baseURL, currentPage, newsTypeId, debouncedSearch]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500); // Wait 500ms after last change before triggering search

        return () => clearTimeout(timer);
    }, [search]);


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

    if (!data.data) {
        return (
            <div className="page-wrapper">
                <div className="row">
                    <div className="col-md-12">
                        <h3>{page['not-found'].title}</h3>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <>
            <TitleBanner lang={lang} title={title} page={page} baseURL={baseURL}/>
            <div className="content-inner">
                <div className="content-wrapper pad-none">
                    <div className="content-inner">
                        <section id="blog-section" className="blog-section pad-bottom-70">
                        <div className="container">
                        <div className="search-container" style={{ marginBottom: '1.5rem' }}>
                                    <form action="#" method="get">
                                        <input
                                            type="text"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder={lang === 'mn' ? "Хайх..." : "Search..."}
                                            className="search-input"
                                        />
                                    </form>
                                </div>

                            <div className="blog-main-wrap blog-grid masonry-grid-default">
                                <div className="">
                                    <div className="row">
                                    {data.data.map((item: any, index: Key | null | undefined) => (
                                        <div className="col-md-4" key={index}>
                                        <div className="isotope-grid zoom-gallery" data-gutter="30">
                                            <NewsBox item={{
                                            createdAt: `${item.createdDate}`,
                                            mnTitle: `${item.title}`,
                                            id: `${item.id}`,
                                            mnHeadline: `${item.headLine}`,
                                            image: `${item.imageUrl}`
                                            }} lang={lang} buttons={buttons} />
                                        </div>
                                        </div>
                                    ))}
                                    </div>
                                </div>
                            </div>
                            <Pagination currentPage={currentPage} totalPages={pageSize} buttons={buttons} />
                        </div>
                        </section>
                    </div>
                </div>
            </div>
        </>
    )
}

export default NewsSectionBody