"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Logo from '../../../../public/img/Logo.png'

interface StructureDetailProps {
    detail: any;
  }

const StructureDetail: React.FC<StructureDetailProps> = ({ detail }) =>  {
    console.log("detail", detail)
  return (
        <div className="row">
        {detail ? (
            <div>
            <div className="col-md-12">
                <div className="events-inner">
                    <div className="events-item">
                        <div className="media">
                            <div className="event-date col-md-5"><Image src={Logo} className="company-logo" alt="Contact Map"/><span className="company-name">{detail.name}</span>
                            </div>
                            <div className="media-body align-self-center col-md-7">
                                <div className="event-content">
                                    <div className="event-title"><h5><a href="event-details.html">Хаяг</a></h5>
                                    <span className="company-locate">{detail.address}</span>
                                    </div>
                                    <div className="contacts">
                                    <div className='contact-wrap'>
                                        <p>Веб сайт:</p>
                                        <span>{detail.web}</span>
                                    </div>
                                    <div className='contact-wrap'>
                                        <p>Утас:</p>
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
                <div dangerouslySetInnerHTML={{ __html: detail.body }} />
            </div>
            </div>
            ) : (
                <p>Loading</p>
              )}
        </div>
  );
};

export default StructureDetail;
