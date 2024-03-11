'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import axios from 'axios'
import Loader from '@/app/components/Loader/Loader';
import AbTeam from '../[lang]/about/about-team/ab-team';
import StrategyBox from './stragtegyBox';

interface StrategysBodyProps {
    lang: Locale;
    baseURL: string | undefined;
    page: any;
    buttons: any
}

const StrategysBody: React.FC<StrategysBodyProps> = ({ lang, baseURL, page, buttons }) => {
    const [data, setData] = useState<any>(null);
    

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/strategy/all?lang=${lang}`
            );
            setData(response.data.data);
        };

        fetchData();
    }, [lang, baseURL]);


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
            <div className="row">
                {data.map((item: any, index: Key | null | undefined) => (
                    <div className="col-md-4" key={index}>
                    <div className="isotope-grid zoom-gallery" data-gutter="30">
                        <StrategyBox item={{
                        title: `${item.title}`,
                        id: `${item.id}`,
                        }} lang={lang} buttons={buttons} />
                    </div>
                    </div>
                ))}                                                     
            </div>
        </>
    )
}

export default StrategysBody