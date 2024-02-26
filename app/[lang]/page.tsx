import { Locale, i18n } from "@/i18n.config";
import "bootstrap/dist/css/bootstrap.css";
import Currency from "../components/currency/currency";
import { Key, useEffect, useState } from "react";
import axios from "axios";
import { getDictionary } from "@/lib/dictionary";
import Projects from "../components/Projects/projects";
import Banner from "../components/banner";
import HomeProjects from "../components/home/projects/projects";
import dynamic from "next/dynamic";
const Graphic = dynamic(() => import('../components/graphic/graphic'), {
  ssr: false,
});
const AboutUs = dynamic(() => import('../components/about-us/about-us'), {
  ssr: false,
});
const Slogan = dynamic(() => import('../components/slogan/slogan'), {
  ssr: false,
});
const JobAds = dynamic(() => import('../components/job_ads/job_ads'), {
  ssr: false,
});
const VideoNews = dynamic(() => import('../components/video_news/video_news'), {
  ssr: false,
});
const News = dynamic(() => import('../components/news/news'), {
  ssr: false,
});
const SubCompany = dynamic(() => import('../components/sub_company/sub_company'), {
  ssr: false,
});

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
      return <VideoNews lang={lang} page={page} baseURL={process.env.BACKEND_URL} />;
    case "NEWS":
      return <News page={page} lang={lang} button={buttons} baseURL={process.env.BACKEND_URL} />;
    case "SUBSIDIARY_COMPANY":
      return <SubCompany page={page} />;
    case "MAP":
      return <Projects page={page} baseURL={process.env.BACKEND_URL} />;
    case "CURRENCY":
      return <Currency page={page} baseURL={process.env.BACKEND_URL}/>;
    default:
      return <div>Error: Invalid section code</div>;
  }
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function Home({ params }: { params: { lang: Locale } }) {
  const { page, buttons,banner } = await getDictionary(params.lang);
  const res = await axios.get(`${process.env.BACKEND_URL}/api/section`);
  const data: any = res.data.data;

  return (
    <div>
      <Banner lang={params.lang} />
      <HomeProjects banner={banner} button={buttons} lang={params.lang} baseURL={process.env.BACKEND_URL}></HomeProjects>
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
