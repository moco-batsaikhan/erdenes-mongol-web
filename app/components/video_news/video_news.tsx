"use client";
import React, { Key, useEffect, useState } from "react";
import "./video_news.css";
import dynamic from "next/dynamic";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import axios from "axios";
import Loader from "../Loader/Loader";
import { Locale } from "../../../i18n.config";

interface videNewsItem {
  id: number;
  name: string;
  url: string;
  active: boolean;
}

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

const VideoNews = ({
  lang,
  page,
  baseURL,
}: {
  lang:Locale
  page: any;
  baseURL: string | undefined;
}) => {
  const [data, setData] = useState<videNewsItem[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(`${baseURL}/api/news/7?lang=${lang}`);
      setData(response.data.data);
    };

    fetchData();
  }, [baseURL]);

  if (!data) {
    return (
      <div className="page-wrapper">
        <div className="row">
          <div className="col-md-12">
            <Loader />;
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="title-wrap text-center">
              <div className="section-title">
                <span className="sub-title theme-color text-uppercase">
                  {page.home.newsVideo.title}
                </span>
                <h2 className="section-title margin-top-5">
                  {page.home.newsVideo.title2}
                </h2>
              </div>
            </div>
            <div className="">
              {data ? (
                <OwlCarousel
                  className="blog-main-wrapper blog-style-1"
                  responsive={{
                    0: { items: 1, nav: false },
                    600: { items: 2, nav: false },
                    1000: { items: 3, nav: false },
                  }}
                >
                  {data.map((item: any, index: Key | null | undefined) => (
                    <div key={index} className="item ">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          <iframe
                            width={390}
                            height={240}
                            src={
                              "http://www.youtube.com/embed/" +
                              item.url.split("?v=")[1]
                            }
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          ></iframe>
                        </div>
                        <div className="blog-details">
                          <div className="blog-title">
                            <h4 className="margin-bottom-10">
                              <a
                                href={item.url}
                                target="_blank"
                                className="blog-name"
                              >
                                {item.name}
                              </a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </OwlCarousel>
              ) : (
                <p className="text-dark">Loading...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoNews;
