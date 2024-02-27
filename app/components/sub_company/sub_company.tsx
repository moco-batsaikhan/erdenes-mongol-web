"use client";
import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import "./sub_company.css";
import axios from "axios";
import { Locale } from "@/i18n.config";
import Loader from "../Loader/Loader";
import Link from "next/link";

const SubCompany = ({ page, lang, baseURL }: { page: any, lang: Locale, baseURL: string }) => {

  const [data, setData] = useState<any | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(`${baseURL}/api/company/structures/all?lang=${lang}`);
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
    <div className="mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="title-wrap text-center">
              <div className="section-title">
                <span className="sub-title theme-color text-uppercase">
                  {page.home.subCompany.title}
                </span>
                <h2 className="section-title margin-top-5">{page.home.subCompany.title2}</h2>
              </div>
            </div>
            <div className="">
              <Marquee className="track">
                {data.map((item: any, index: React.Key | null | undefined) => (
                  <div key={index} className="">
                    
                    <Link href={`/${lang}/about/structure?itemId=${index}`}>
                    <img
                      src={item.icon}
                      className="icon-img subIcons"
                      alt=""
                    /></Link>
                  </div>
                ))}
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubCompany;
