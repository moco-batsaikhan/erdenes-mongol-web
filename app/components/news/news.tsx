"use client";
import React, { Key, useEffect, useState } from "react";
import "./news.css";
import dynamic from "next/dynamic";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import axios from "axios";
import Link from "next/link";
import { Locale } from "@/i18n.config";
import { format } from "date-fns";
import Loader from "../Loader/Loader";

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

interface newsItem {
  id: number;
  title: string;
  headLine: string;
  imageUrl: string;
  active: boolean;
  special: boolean;
  createdDate: Date;
}

const News = ({
  page,
  button,
  lang,
  baseURL,
}: {
  page: any;
  button: any;
  lang: Locale;
  baseURL: string | undefined;
}) => {
  const [data, setData] = useState<newsItem[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(`${baseURL}/api/news/3?lang=${lang}`);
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
    );
  }
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-12">
          <div className="title-wrap text-center">
            <div className="section-title">
              <span className="sub-title theme-color text-uppercase">
                {page.home.news.title}
              </span>
              <h2 className="section-title margin-top-5">
                {page.home.news.title2}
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
                        <img
                          src={item.imageUrl}
                          className="img-fluid squared"
                          alt=""
                        />

                        <div className="top-meta">
                          <ul className="top-meta-list">
                            <li>
                              <div className="post-date">
                                <a href="#">
                                  <i className="ti-calendar"></i>
                                  {format(item.createdDate, "yyyy-MM-dd")}
                                </a>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="blog-details">
                        <div className="blog-title">
                          <h4 className="margin-bottom-10">
                            <Link
                              href={`/${lang}/news/${item.id}`}
                              className="blog-name"
                            >
                              {item.title}
                            </Link>
                          </h4>
                        </div>
                        {/* <div className="post-desc mt-2">
                            <div className="blog-designation">
                                <p className="mb-0">{item.headLine}</p>
                            </div>
                        </div> */}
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
  );
};

export default News;
