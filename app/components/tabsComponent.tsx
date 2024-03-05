"use client";

import React, { useState } from "react";
import Sidebar from "./sidebar/sidebar";
import StructureDetail from "./structure-detail/structureDetail";
import { Locale } from "@/i18n.config";

interface TabsComponentProps {
  data: any;
  indx: number;
  lang: Locale
}

const TabsComponent: React.FC<TabsComponentProps> = ({ data, lang, indx }) => {
  const [selectedDetail, setSelectedDetail] = useState<any>(data[indx]);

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
