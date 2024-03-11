"use client";
import axios from "axios";
import { Key, useEffect, useState } from "react";
import Sidebar from "./sidebar/sidebar";
import StructureDetail from "./structure-detail/structureDetail";
import { Locale } from "@/i18n.config";
import Loader from "./Loader/Loader";

interface TabsComponentProps {
  indx: number;
  lang: Locale;
  baseURL: string | undefined;
}

const TabsComponent: React.FC<TabsComponentProps> = ({ lang, indx, baseURL }) => {
  const [data, setData] = useState<any>(null);
  const [selectedDetail, setSelectedDetail] = useState<any>(null);
  // const [selectedDetail, setSelectedDetail] = useState<any>(data[indx]);


    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/company/structures/all?lang=${lang}`
            );
            setData(response.data.data);
            console.log("structure", response.data)
        };

        fetchData();
    }, [lang, baseURL]);

    useEffect(() => {
      if (data && data[indx]) {
        setSelectedDetail(data[indx]);
      }
    }, [data, indx]);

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
    <div className="container">
      <div className="sermon-main-wrap sermon-list sermon-grid-2">
        <div className="row">
          <div className="col-lg-4 pe-5 px-sm-15">
            <div className="sidebar left-sidebar">
              <Sidebar data={data} lang={lang} indx={indx} />
            </div>
          </div>
          <div className="col-lg-8">
            <StructureDetail detail={selectedDetail} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabsComponent;
