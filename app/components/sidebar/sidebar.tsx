"use client";

import React from "react";

interface SidebarProps {
  data: any;
  onItemClick: (detail: any) => void; 
}

const Sidebar: React.FC<SidebarProps> = ({ data, onItemClick }) => {
  const handleItemClick = (item: any) => {
    console.log("item.detail", item)
    onItemClick(item); 
  };

  return (
    <div className="widget category-widget">
        <div className="widget-title">
            <h3 className="title">Компанийн бүтэц</h3>
        </div>
      <ul className="category-list">
        {data.map((structureData: any, index: number) => (
          <li className="cat-item" key={index} onClick={() => handleItemClick(structureData)}>
            <p>{structureData.name}</p>
          </li>
        ))}
      </ul>
    </div>

  );
};

export default Sidebar;
