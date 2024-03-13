"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

interface StructureDetailProps {
  detail: any;
}

const StructureDetail: React.FC<StructureDetailProps> = ({ detail }) => {
  return (
    <div className="row">
      {detail ? (
        <div>
          <div className="col-md-12">
            <div className="events-inner">
              <div className="events-item">
                <div className="media">
                  <div className="event-date col-md-5">
                    <img
                      src={detail.icon}
                      className="company-logo"
                      alt="Contact Map"
                    />
                    <span className="company-name">{detail.name}</span>
                  </div>
                  <div className="media-body align-self-center col-md-7">
                    <div className="event-content">
                      <div className="event-title">
                        <h6 className="m-0">Хаяг</h6>
                        <span className="company-locate">{detail.address}</span>
                      </div>
                      <div className="contacts mt-3">
                        {/* <div className="contact-wrap">
                          <p className="m-0">Веб сайт:</p>
                          <a href={detail.web} target="_blank">
                            {detail.web.split("://")[1]}
                          </a>
                        </div> */}
                        <div className="contact-wrap">
                          <p className="m-0">Утас:</p>
                          <span>{detail.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-12">
            <div className='htmlRender' dangerouslySetInnerHTML={{ __html: detail.body }} />
          </div>
        </div>
      ) : (
        <p>Loading</p>
      )}
    </div>
  );
};

export default StructureDetail;
