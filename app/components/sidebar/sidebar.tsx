"use client";

import { Locale } from "@/i18n.config";
import React from "react";

interface SidebarProps {
  data: any;
  lang: Locale
  indx: any;
}


const Sidebar: React.FC<SidebarProps> = ({ data, lang, indx }) => {

  console.log("data ss", data)

  return (
    <div className="widget category-widget">
      <div className="">
        <h4 className="title">Компанийн бүтэц</h4>
      </div>
      <ul className="category-list mt-3">
        {data.map((structureData: any, index: number) => (
          <li className={indx == index ? 'active cat-item' : "cat-item"} key={index} >
            <a href={`/${lang}/about/structure?itemId=${index}`}>
              <p> {structureData.name}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>

  );
};

export default Sidebar;
