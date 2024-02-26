"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import MnMap from "../map/map";
import { format } from "date-fns";
import "./style.css";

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
}: {
  page: any;
  baseURL: string | undefined;
}) => {
  const [filter, setFilter] = useState<string>("ALL");
  const [data, setData] = useState<MapItem[] | null>(null);
  const currentDate = new Date();
  const formattedDate = format(currentDate, 'yyyy-MM-dd');


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${baseURL}/api/map-data/all/${filter}`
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

  const handleFilterClick = (dataType: string) => {
    setFilter(dataType);
  };

  return (
    <div className="mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="map-header">
              <div className=" text-center">
                <div className="section-title">
                  <span className="sub-title theme-color text-uppercase">
                    {page.home.projects.title}
                  </span>
                  <h2 className="section-title margin-top-5">
                    {page.home.projects.title2}
                  </h2>
                </div>
              </div>
              <div className="button-group">
                <button onClick={() => handleFilterClick("IRON")}>Төмөр</button>
                <button onClick={() => handleFilterClick("ORE")}>Хүдэр</button>
                <button onClick={() => handleFilterClick("STEEL")}>Ган</button>
                <button onClick={() => handleFilterClick("ALL")}>БҮГД</button>
              </div>
            </div>

            <div className="">
              {data ? (
                <MnMap data={data} />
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

export default Projects;
