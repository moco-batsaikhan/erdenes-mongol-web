"use client";

import { Locale } from "@/i18n.config";
import MnMap from "./components/map/map";
import "bootstrap/dist/css/bootstrap.css";
import Currency from "./components/currency/currency";
import { useEffect, useState } from "react";
import axios from "axios";
import Graphic from "./components/graphic/graphic";
import AboutUs from "./components/about-us/about-us";
import Slogan from "./components/slogan/slogan";
import JobAds from "./components/job_ads/job_ads";
import VideoNews from "./components/video_news/video_news";
import News from "./components/news/news";
import SubCompany from "./components/sub_company/sub_company";

interface SectionItem {
  name: string;
  code: string;
  priority: number;
}
function getSectionContainer(code: any) {
  switch (code) {
    case "GRAPHIC":
      return <Graphic />;
    case "ABOUT_US":
      return <AboutUs />;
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

export default function Home() {
  const [data, setData] = useState<SectionItem[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios({
          method: "get",
          url: "http://localhost:8000/api/section",
        });
        setData(response.data.data);
        console.log("data", response.data.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="py-24">
      {loading && <p>Loading...</p>}
      {
        <div>
          {data && data.length > 0 ? (
            <div>
              {data.map((item, index) => (
                <div key={index}>{getSectionContainer(item.code)}</div>
              ))}
            </div>
          ) : null}
        </div>
      }
    </section>
  );
}
