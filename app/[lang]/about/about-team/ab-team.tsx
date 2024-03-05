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
    <div className="col-md-7" id={"exp" + item.id}>
      <div className="px-4">
        <div className="team-name">
          <a className="mb-0" style={{}}>
            {item.name}
          </a>
        </div>
        <div className="team-designation">
          <p className="mb-0">{item.division}</p>
        </div>
        <div >
          <h5>{expText}</h5>
          <div style={{overflowY:"auto",maxHeight:"130px"}} dangerouslySetInnerHTML={{ __html: item.experience }} />
        </div>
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
  return (
    <div className="mt-5 row">
      {data.map((item: any, index: Key | null | undefined) => (
        <div key={index} className="col-md-6 col-12 d-flex">
          <div className="team-inner mb-5 col-md-5" id={"image" + index}>
            <div className="team-thumb mb-0 relative">
              <div className="team-overlay"></div>
              <img
                src={item.image}
                className="img-fluid thumb w-100"
                width="480"
                height="485"
                alt="team-img"
              />
              <div className="team-overlay-details top-left-overlay typo-white text-center">
                {/* <div className="social-icons">
                  {item.facebook ? (
                    <a href={item.facebook}>
                      <span className="ti-facebook"></span>
                    </a>
                  ) : (
                    ""
                  )}
                  {item.twitter ? (
                    <a href={item.twitter}>
                      <span className="ti-twitter"></span>
                    </a>
                  ) : (
                    ""
                  )}
                  {item.email ? (
                    <a href={item.email}>
                      <span className="ti-email"></span>
                    </a>
                  ) : (
                    ""
                  )}
                </div> */}
              </div>
            </div>
          </div>
          <DetailExp
            item={item}
            expText={page.about.teamExperience}
          ></DetailExp>
        </div>
      ))}
    </div>
  );
};

export default AbTeam;
