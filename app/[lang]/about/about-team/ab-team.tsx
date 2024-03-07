"use client";
import React, { Key, useState } from "react";
import { Locale } from "@/i18n.config";

export function DetailExp({
  item,
  expText,
}: {
  item: any;
  expText: any;
}) {
  return (
      <div className="about-team-details pad-20" id={"exp" + item.id}>
        <div className="team-name">
          <a className="mb-0" style={{}}>
            {item.name}
          </a>
        </div>
        <div className="team-designation">
          <p className="mb-0">{item.division}</p>
        </div>
        <div className="team-experience">
          <p className="m-0 p-0">{expText}</p>
          <div className="team-exp-text" dangerouslySetInnerHTML={{ __html: item.experience }} />
        </div>
      </div>
  );
}

const AbTeam = ({
  page,
  lang,
  data,
}: {
  page: any;
  data: any;
  lang: Locale;
}) => {

  const handleEmailClick = (email: string) => {
    window.open(`mailto:${email}`, "_blank");
  };

  
  return (
    <div className="mt-5 row team-card-container">
      {data.map((item: any, index: Key | null | undefined) => (
        <div key={index} className="col-md-3">
          <div className="team-inner mb-5">
            <div className="team-thumb mb-0 relative">
              <div className="team-overlay"></div>
              <img
                src={item.image}
                className="img-fluid thumb w-100 team-image"
                width="480"
                height="485"
                alt="team-img"
              />
              <div className="team-overlay-details top-left-overlay typo-white text-center">
                <div className="social-icons">
                  <a href={`mailto:${item.email}`} 
                  onClick={(e) => {
                      e.preventDefault();
                      handleEmailClick(item.email);
                    }}>
                    <span className="ti-email"></span>
                  </a>
                </div>
              </div>
            </div>
            <DetailExp
            item={item}
            expText={page.about.teamExperience}
          ></DetailExp>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AbTeam;
