import { Locale, i18n } from "@/i18n.config";
import MnMap from "./components/map/map";
import "bootstrap/dist/css/bootstrap.css";
import Currency from "./components/currency/currency";
import { Key, useEffect, useState } from "react";
import axios from "axios";
import Graphic from "./components/graphic/graphic";
import AboutUs from "./components/about-us/about-us";
import Slogan from "./components/slogan/slogan";
import JobAds from "./components/job_ads/job_ads";
import VideoNews from "./components/video_news/video_news";
import News from "./components/news/news";
import SubCompany from "./components/sub_company/sub_company";


function getSectionContainer(code: any, lang: Locale) {
  switch (code) {
    case "GRAPHIC":
      return <Graphic lang={lang}  />;
    case "ABOUT_US":
      return <AboutUs lang={lang} />;
    case "SLOGAN":
      return <Slogan />;
    case "JOB_ADS":
      return <JobAds />;
    case "VIDEO_NEWS":
      return <VideoNews />;
    case "NEWS":
      return <News />;
    case "SUBSIDIARY_COMPANY":
      return <SubCompany />;
    case "MAP":
      return <MnMap />;
    case "CURRENCY":
      return <Currency />;
    default:
      return <div>Error: Invalid section code</div>;
  }
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}
export default async function Home({ params }: { params: { lang: Locale } }) {
  const res = await axios.get("http://localhost:8000/api/section");
  const data: any =  res.data.data;

  return (
    <section className="py-24">
      {
        <div>
          {data && data.length > 0 ? (
            <div>
              {data.map((item: { code: any; }, index: Key | null | undefined) => (
                <div key={index}>
                  {getSectionContainer(item.code, params.lang)}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      }
    </section>
  );
}
