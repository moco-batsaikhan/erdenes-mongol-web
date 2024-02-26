"use client";

import React, { useState } from "react";
import Sidebar from "./sidebar/sidebar";
import StructureDetail from "./structure-detail/structureDetail";

interface TabsComponentProps {
  data: any;
}

const TabsComponent: React.FC<TabsComponentProps> = ({ data }) => {
  const [selectedDetail, setSelectedDetail] = useState<any>(data[0]); // State to hold selected detail

  const handleItemClick = (detail: any) => {
    setSelectedDetail(detail); 

  };

  return (
    <div className="container">
      <div className="sermon-main-wrap sermon-list sermon-grid-2">
        <div className="row">
          <div className="col-lg-4 pe-5 px-sm-15">
            <div className="sidebar left-sidebar">
              <Sidebar data={data} onItemClick={handleItemClick} />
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
