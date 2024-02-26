import { Locale, i18n } from "@/i18n.config";
import "bootstrap/dist/css/bootstrap.css";
import Currency from "../components/currency/currency";
import { Key, useEffect, useState } from "react";
import axios from "axios";
import Graphic from "../components/graphic/graphic";
import AboutUs from "../components/about-us/about-us";
import Slogan from "../components/slogan/slogan";
import JobAds from "../components/job_ads/job_ads";
import VideoNews from "../components/video_news/video_news";
import News from "../components/news/news";
import SubCompany from "../components/sub_company/sub_company";
import { getDictionary } from "@/lib/dictionary";
import Projects from "../components/Projects/projects";
import Banner from "../components/banner";
import HomeProjects from "../components/home/projects/projects";

function getSectionContainer(code: any, lang: Locale, page: any, buttons: any) {
  switch (code) {
    case "GRAPHIC":
      return <Graphic page={page} lang={lang} baseURL={process.env.BACKEND_URL} />;
    case "ABOUT_US":
      return <AboutUs lang={lang} />;
    case "SLOGAN":
      return <Slogan page={page} />;
    case "JOB_ADS":
      return <JobAds page={page} buttons={buttons} lang={lang} />;
    case "VIDEO_NEWS":
      return <VideoNews page={page} baseURL={process.env.BACKEND_URL} />;
    case "NEWS":
      return (
        <News
          page={page}
          lang={lang}
          button={buttons}
          baseURL={process.env.BACKEND_URL}
        />
      );
    case "SUBSIDIARY_COMPANY":
      return <SubCompany page={page} />;
    case "MAP":
      return <Projects page={page} baseURL={process.env.BACKEND_URL} />;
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
  const { page, buttons } = await getDictionary(params.lang);
  const res = await axios.get(`${process.env.BACKEND_URL}/api/section`);
  console.log(" ========+>" + res);
  const data: any = res.data.data;

  return (
    <div>
      <Banner lang={params.lang} />
      <HomeProjects page={page} button={buttons} lang={params.lang} baseURL={process.env.BACKEND_URL}></HomeProjects>
      <section className="mt-2 pt-0">
        {
          <div>
            {data && data.length > 0 ? (
              <div>
                {data.map(
                  (item: { code: any }, index: Key | null | undefined) => (
                    <div key={index}>
                      {getSectionContainer(
                        item.code,
                        params.lang,
                        page,
                        buttons
                      )}
                    </div>
                  )
                )}
              </div>
            ) : null}
          </div>
        }
      </section>
    </div>
  );
}
