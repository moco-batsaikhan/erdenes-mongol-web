'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import axios from 'axios'
import Loader from '@/app/components/Loader/Loader';
import AbTeam from '../[lang]/about/about-team/ab-team';

interface TeamBodyProps {
    lang: Locale;
    baseURL: string | undefined;
    page: any
}

const TeamBody: React.FC<TeamBodyProps> = ({ lang, baseURL, page }) => {
    const [data, setData] = useState<any>(null);
    

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/employees/list/1?lang=${lang}`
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
            <div className="page-wrapper">
                <div className="page-wrapper-inner">
                <TitleBanner lang={lang} title={page["about-team"].title} page={page} baseURL={baseURL}/>

                <div className="content-wrapper pad-none">
                    <div className="content-inner">
                    <section
                        id="team-section"
                        className="team-section pad-top-120 pad-bottom-70"
                    >
                        <h2 className="screen-reader-text">Team</h2>
                        <div className="container">
                        <div className="row">
                            <div className="col-md-12">
                            <div className="team-main-wrapper team-grid team-style-1">
                                <div className="row">
                                {data ? (
                                    <div>
                                    <AbTeam page={page} data={data} lang={lang}></AbTeam>
                                    </div>
                                ) : (
                                    <Loader />
                                )}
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

export default TeamBody