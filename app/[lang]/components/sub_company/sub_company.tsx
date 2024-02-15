"use client";
import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import icon1 from "@/public/img/sub_comp/compIcon1.png";
import icon2 from "@/public/img/sub_comp/compIcon2.png";
import icon3 from "@/public/img/sub_comp/compIcon3.png";
import icon4 from "@/public/img/sub_comp/compIcon4.png";
import icon5 from "@/public/img/sub_comp/compIcon5.png";
import icon6 from "@/public/img/sub_comp/compIcon6.png";
import icon7 from "@/public/img/sub_comp/compIcon7.png";
import "./sub_company.css";

const SubCompany = ({ page }: { page: any }) => {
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
                <div className="currency-container">
                  <Image src={icon1} alt="icon-img" />
                </div>
                <div className="currency-container">
                  <Image src={icon2} alt="icon-img" />
                </div>
                <div className="currency-container">
                  <Image src={icon3} alt="icon-img" />
                </div>
                <div className="currency-container">
                  <Image src={icon4} alt="icon-img" />
                </div>
                <div className="currency-container">
                  <Image src={icon5} alt="icon-img" />
                </div>
                <div className="currency-container">
                  <Image src={icon6} alt="icon-img" />
                </div>
                <div className="currency-container">
                  <Image src={icon7} alt="icon-img" />
                </div>
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubCompany;
