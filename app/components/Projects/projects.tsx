"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import MnMap from "../map/map";
import "./style.css"

interface MapItem {
  id: number;
  name: string;
  information: string;
  dataType: string;
  latitude: number;
  longitude: number;
}

const Projects = ({ page }: { page: any }) => {
  const [filter, setFilter] = useState<string>('ALL'); 
  const [data, setData] = useState<MapItem[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('filter map', filter)
        const response = await axios.get(`${process.env.BACKEND_URL}/api/map-data/all/${filter}`);
        if (response.data && response.data.data) {
          setData(response.data.data);
          console.log('response', data)
        } else {
          console.error('API response data is null');
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [filter]);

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
                    <button onClick={() => handleFilterClick('IRON')}>Төмөр</button>
                    <button onClick={() => handleFilterClick('ORE')}>Хүдэр</button>
                    <button onClick={() => handleFilterClick('STEEL')}>Ган</button>
                    <button onClick={() => handleFilterClick('ALL')}>БҮГД</button>
                </div>
            </div>
            
            <div className="">
              {data ? (
                <MnMap data={data}/>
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
