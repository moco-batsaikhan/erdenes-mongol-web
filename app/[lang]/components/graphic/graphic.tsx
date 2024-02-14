import React, { useEffect, useState } from "react";
import "./graphic.css";
import { Locale } from "../../../../i18n.config";
import { getDictionary } from "../../../../lib/dictionary";

const Graphic = async ({ lang }: { lang: Locale }) => {
  const { page } = await getDictionary(lang);
  return (
    <div className="mb-5" style={{ backgroundColor: "#F9F9FB" }}>
      <div className="container">
        <div className="p-5">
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
                        <div className="pad-top-15">
                          <p className="margin-bottom-20 text-left">
                            {page.home.graphic.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 px-3 ps-xl-0">graphic haragdana</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Graphic;
