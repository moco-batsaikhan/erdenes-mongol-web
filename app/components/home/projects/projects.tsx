"use client";
import React, { Key, useEffect, useState } from "react";
import "./projects.css";
import dynamic from "next/dynamic";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import axios from "axios";
import Link from "next/link";
import { Locale } from "@/i18n.config";
import {
  format,
  formatDistance,
  formatDistanceToNow,
  formatDistanceToNowStrict,
  intlFormatDistance,
} from "date-fns";
import Loader from "../../Loader/Loader";
import { enUS, mn, zhCN } from "date-fns/locale";

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});
const nowDate = new Date();


interface newsItem {
  id: number;
  title: string;
  headLine: string;
  imageUrl: string;
  active: boolean;
  special: boolean;
  createdDate: Date;
}

export function formatDateDistanceNow(date: any, banner: any) {
  const now = new Date().getTime();
  const datePosted = new Date(date).getTime();
  const diffTime = Math.abs(now - datePosted);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays >= 30) {
    return banner.oldNews;
  } else if (diffDays >= 7) {
    return banner.weekNews.replace("xxx", ~~(diffDays / 7));
  } else if (diffDays >= 1) {
    return banner.daysNews.replace("xxx", diffDays);
  }
  return diffDays;
}

const HomeProjects = ({
  banner,
  button,
  lang,
  baseURL,
}: {
  banner: any;
  button: any;
  lang: Locale;
  baseURL: string | undefined;
}) => {
  const [data, setData] = useState<newsItem[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(`${baseURL}/api/news/5?lang=${lang}`);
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
    <div className="container" style={{ transform: "translate(0px, -90px)" }}>
      <div className="row">
        <div className="col-md-12">
          <div className="">
            {data ? (
              <OwlCarousel
                className="blog-main-wrapper blog-style-1"
                responsive={{
                  0: { items: 1, nav: false },
                  600: { items: 2, nav: false },
                }}
              >
                {data.map((item: any, index: Key | null | undefined) => (
                  <div
                    key={index}
                    className="item card m-2 border-0 shadow-sm b-radius-10"
                  >
                    <div className="row">
                      <div className="col-5 m-auto col-md-5 col-lg-3">
                        <div
                          style={{
                            color: "rgb(0, 66, 66)",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              fontWeight: 700,
                              borderTopLeftRadius: "15px",
                              borderTopRightRadius: "15px",
                              padding: "1rem",
                              backgroundColor: "#F9F9FB",
                            }}
                          >
                            <i className="ti-calendar"></i>
                            <br />
                            {format(item.createdDate, "yyyy-MM-dd")}
                          </div>
                          <div
                            style={{
                              backgroundColor: "#004242",
                              color: "white",
                              borderBottomLeftRadius: "15px",
                              borderBottomRightRadius: "15px",
                              fontSize: "12px",
                            }}
                          >
                            {(format(item.createdDate, "yyyy-MM-dd") <= format(nowDate, "yyyy-MM-dd")) ? banner.oldNews : banner.coming}
                          </div>
                        </div>
                      </div>
                      <div className="col-7 m-auto col-lg-9 col-md-7">
                        <h4
                          className="mt-2 text-uppercase"
                          style={{ fontSize: "17px" }}
                        >
                          {item.title} <br />
                        </h4>
                        <Link
                          href={`/${lang}/news/${item.id}`}
                          className="blog-name mt-1"
                          style={{
                            fontWeight: "lighter",
                            fontSize: "12px",
                            color: "#8d9297",
                            textDecoration: "underline",
                          }}
                        >
                          {button.more}
                        </Link>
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

export default HomeProjects;
