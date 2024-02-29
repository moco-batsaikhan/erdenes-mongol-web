import React from 'react';
import '../components/news-box/style.css'
import Link from 'next/link';
import { format } from "date-fns";
import StrategyImage from '@/public/img/strategy.png'
import { Locale } from '@/i18n.config';
import Image from 'next/image';


interface StrategyBoxProps {
    item: {
        title: string;
        id: string;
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

                        <Image
                            className="img-fluid" width="1170" height="694" alt="blog-img"
                            src={StrategyImage}
                        />
                    </div>
                    <div className="blog-details">
                        <div className="blog-title">
                            <h5 className="margin-bottom-10">{item.title}</h5>
                        </div>
                        <div className="post-desc mt-2">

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