"use client"
import axios from "axios";
import { Locale } from "@/i18n.config";
import { useEffect, useState } from "react";
import Loader from "./Loader/Loader";

export default function Banner({ lang, banner, buttons, baseURL }: { lang: Locale, banner: any, buttons: any, baseURL: string | undefined; }) {

  const [bannerData, setBanner] = useState<any>(null);
  const [data, setData] = useState<any>(null);



  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/newsSpecial?lang=${lang}`
      );
      setData(response.data);
      const bannerData = await axios.get(`${baseURL}/api/banner?lang=${lang}`);

      setBanner(bannerData);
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
    );
  }

  return (
    <section
      className="bgImage"
      style={{
        backgroundImage: `url(${bannerData?.data.data.imageUrl})`,
      }}
    >
      <div className="container">
        <div className="">
          <div className="col-9 text-center " style={{ marginTop: "10rem" }}>
            <div className="section-title typo-white mb-0 text-start">
              <span className="sub-title  banner-title text-uppercase">
                {data?.news ? banner.title : ""}
              </span>
              <h2 className="section-title text-white margin-top-5 mb-4 text-uppercase">
                {data?.news ? data.news.title : ""}
              </h2>
              <p
                style={{
                  color: "rgb(255 255 255 / 74%)",
                  maxWidth: "170ch",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {data?.news ? data.news.headLine : ""}
              </p>
            </div>
            <p className="text-start">
              {data?.news ? (
                <a href={`${lang}/news/${data.news.id}`} className="btn btn-large btn-transparent mr-auto">
                  {buttons.more}
                </a>
              ) : (
                ""
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
