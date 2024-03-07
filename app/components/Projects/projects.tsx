"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import MnMap from "../map/map";
import "./style.css";
import Accordion from "../map/accordion";
import Loader from "../Loader/Loader";
import { Locale } from "@/i18n.config";


interface MapItem {
  id: number;
  name: string;
  information: string;
  dataType: string;
  latitude: number;
  longitude: number;
}


const Projects = ({
  page,
  baseURL,
  lang
}: {
  page: any;
  baseURL: string | undefined;
  lang: Locale
}) => {
  const [filter, setFilter] = useState<string>("ALL");
  const [data, setData] = useState<MapItem[] | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [activeButton, setActiveButton] = useState<string>("ALL");


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${baseURL}/api/map-data/all/${filter}?lang=${lang}`
        );
        if (response.data && response.data.data) {
          setData(response.data.data);
        } else {
          console.error("API response data is null");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [filter, baseURL]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 930);
    };

    handleResize(); 
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleFilterClick = (dataType: string) => {
    setFilter(dataType);
    setActiveButton(dataType);
    
  };

  return (
    <div className="mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="map-header">
              <div className=" ">
                <div className="section-title">
                  <span className="project-title theme-color text-uppercase">
                    {page.home.projects.title}
                  </span>
                  <h2 className="project-section-title margin-top-5">
                    {page.home.projects.title2}
                  </h2>
                </div>
              </div>
              <div className="button-group">
                <button className={activeButton === "IRON" ? "activeButton" : ""} onClick={() => handleFilterClick("IRON")}>{page.home.projects.filterIron}</button>
                <button className={activeButton === "ORE" ? "activeButton" : ""} onClick={() => handleFilterClick("ORE")}>{page.home.projects.filterOre}</button>
                <button className={activeButton === "STEEL" ? "activeButton" : ""} onClick={() => handleFilterClick("STEEL")}>{page.home.projects.filterSteel}</button>
                <button className={activeButton === "ALL" ? "activeButton" : ""} onClick={() => handleFilterClick("ALL")}>{page.home.projects.filterAll}</button>
              </div>
            </div>

            <div className="">
            {isMobile ? (
                <Accordion data={data} />
              ) : (
                data ? (
                  <MnMap data={data} lang={lang} page={page} />
                ) : (
                  <Loader/>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
