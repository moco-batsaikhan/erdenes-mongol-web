'use client'
import { Locale } from "@/i18n.config";
import Currency from "../currency/currency";
import { Key, useEffect, useState } from "react";
import Projects from "../Projects/projects";
import dynamic from "next/dynamic";
import axios from "axios";

const Graphic = dynamic(() => import('../graphic/graphic'), {
    ssr: false,
});
const AboutUs = dynamic(() => import('../about-us/about-us'), {
    ssr: false,
});
const Slogan = dynamic(() => import('../slogan/slogan'), {
    ssr: false,
});
const JobAds = dynamic(() => import('../job_ads/job_ads'), {
    ssr: false,
});
const VideoNews = dynamic(() => import('../video_news/video_news'), {
    ssr: false,
});
const News = dynamic(() => import('../news/news'), {
    ssr: false,
});
const SubCompany = dynamic(() => import('../sub_company/sub_company'), {
    ssr: false,
});

function getSectionContainer(code: any, lang: Locale, page: any, buttons: any, baseURL: string, mainData: any) {
    switch (code) {
        case "GRAPHIC":
            return <Graphic page={page} lang={lang} baseURL={baseURL} />;
        case "ABOUT_US":
            return <AboutUs page={page} lang={lang} buttons={buttons} baseURL={baseURL} />;
        case "SLOGAN":
            return <Slogan page={page} mainData={mainData}/>;
        case "JOB_ADS":
            return <JobAds page={page} buttons={buttons} lang={lang} mainData={mainData}/>;
        case "VIDEO_NEWS":
            return <VideoNews lang={lang} page={page} baseURL={baseURL} />;
        case "NEWS":
            return <News page={page} lang={lang} button={buttons} baseURL={baseURL} />;
        case "SUBSIDIARY_COMPANY":
            return <SubCompany page={page} lang={lang} baseURL={baseURL} />;
        case "MAP":
            return <Projects page={page} baseURL={baseURL} lang={lang}/>;
        case "CURRENCY":
            return <Currency  page={page} baseURL={baseURL} />;
        default:
            return <div>Error: Invalid section code</div>;
    }
}



export default function SectionRender({ page, buttons, lang, baseURL, mainData }: { lang: Locale, buttons: any, page: any, baseURL: any, mainData: any }) {
    const [data, setData] = useState<any[] | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(`${baseURL}/api/section`);
            setData(response.data.data);
        };

        fetchData();
    }, [baseURL]);

    return (
        <div>
            {data && data.length > 0 ? (
                <div >
                    {data.map(
                        (item: { code: any }, index: Key | null | undefined) => (
                            <div key={index} className="mt-3 mb-3">
                                {getSectionContainer(
                                    item.code,
                                    lang,
                                    page,
                                    buttons,
                                    baseURL,
                                    mainData
                                )}
                            </div>
                        )
                    )}
                </div>
            ) : null}
        </div>

    );
}
