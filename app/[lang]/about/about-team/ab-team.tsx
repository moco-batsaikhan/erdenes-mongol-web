"use client";
import React, { Key, useState } from "react";
import { Locale } from "@/i18n.config";
import Link from "next/link";
import AbTeamModal from "@/app/components/abTeamModal";

export function DetailExp({
  item,
  expText,
  page
}: {
  item: any;
  expText: any;
  page: any;
}) {
  const [modalOpen, setModalOpen] = useState(false);

  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };
  return (
      <div className="about-team-details pad-20" id={"exp" + item.id}>
        <div className="team-name">
          <a className="mb-0" style={{}} onClick={toggleModal}>
            {item.name}
          </a>
            
          {modalOpen && <AbTeamModal onClose={toggleModal} item={item} page={page}/>}
        </div>
        <div className="team-designation">
          <p className="mb-0">{item.division}</p>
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
    <div className="mt-5 row team-card-container">
      {data.map((item: any, index: Key | null | undefined) => (
        <div key={index} className="col-md-3">
          <div className="team-inner mb-5">
            <div className="team-thumb mb-0 relative">
              <div className="team-overlay"></div>
              <img
                src={item.image}
                className="img-fluid thumb w-100 team-image"
                
                alt="team-img"
              />
              <div className="team-overlay-details top-left-overlay typo-white text-center">
                <div className="social-icons">
                  <a href={`mailto:${item.email}`}  >
                    <span className="ti-email"></span>
                  </a>
                </div>
              </div>
            </div>
            <DetailExp
            page={page}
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
