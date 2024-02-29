import React from 'react';
import '../components/news-box/style.css'
import Link from 'next/link';
import { format } from "date-fns";
import { Locale } from '@/i18n.config';


interface StrategyBoxProps {
    item: {
        title: string;
        id: string;
        image: string
    };
    lang: Locale,
    buttons: any
}


const StrategyBox: React.FC<StrategyBoxProps> = ({ item, lang, buttons }) => {

    return (
        <div className="isotope-item">
            <div className="blog-style-1">
                <div className="blog-inner">
                    <div className="blog-thumb relative">

                        <img
                            className="img-fluid" width="1170" height="694" alt="blog-img"
                            src={item.image}
                        />
                        {/* <div className="top-meta">
                            <ul className="top-meta-list">
                                <li><div className="post-date"><a href="#"><i className="ti-calendar"></i> {format(item.createdAt, "yyyy-MM-dd")} </a></div></li>
                            </ul>
                        </div> */}
                    </div>
                    <div className="blog-details">
                        {/* <div className="blog-title">
                            <h5 className="margin-bottom-10">{item.mnTitle}</h5>
                        </div> */}
                        <div className="post-desc mt-2">

                            <div className="blog-designation">
                                <p className="mb-0">{item.title}</p>
                            </div>

                            <div className="blog-link">
                                <Link href={`/${lang}/strategy/${item.id}`} className="link font-w-500">{buttons.more}</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StrategyBox;