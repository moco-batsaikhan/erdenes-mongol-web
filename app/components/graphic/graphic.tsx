"use client"
import "./graphic.css";
import { Locale } from "@/i18n.config";
import axios from "axios";
import Loader from "../Loader/Loader";
import GraphRenderer from "../graph-render/graphRender";
import { useEffect, useState } from "react";

interface graphItem {
  id: number;
  description: string;
  graphType: string;
  json: any;
}

const Graphic = ({ page, lang, baseURL }: { page: any, lang: Locale, baseURL: string | undefined; }) => {
  const [data, setData] = useState<graphItem | null>(null);


  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/home/graph?lang=${lang}`
      );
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
    )
  }

  return (
    <div className="mb-5" style={{ backgroundColor: "#F9F9FB" }}>
      <div className="container">
        <div className="" style={{padding:"2rem 0"}}>
          <div className="row ">
            <div className="col-xl-6 align-self-center ">
              <div className="about-wrap relative">
                <div className="about-wrap-inner">
                  <div className="about-wrap-details">
                    <div className="">
                      <div className="about-img bf-pattern mb-5 mb-xl-0">
                        <div className="section-title">
                          <span className="sub-title theme-color text-uppercase">
                            {page.home.graphic.title}
                          </span>
                          <h2 className="section-title margin-top-5">
                            {page.home.graphic.title2}
                          </h2>
                        </div>
                        <div className="pad-top-10">
                          <p className="margin-bottom-20 text-left description">
                            {data.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 px-3 ps-xl-0">
              <GraphRenderer graphType={data.graphType} graphData={data.json} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Graphic;
