import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import "../../main-styles/style.css";
import "../../main-styles/color-styles.css";
import "./style.css";
import Image from "next/image";
import React, { Key } from "react";
import axios from "axios";
import TitleBanner from "../../components/page-title-banner/titleBanner";
import Cover from "../../../../public/img/cover.png";

export default async function AboutTeam({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const { page } = await getDictionary(lang);

  const res = await axios.get("http://43.231.114.157/api/employees/1");
  const data: any = res.data.data;

  return (
    <>
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <TitleBanner lang={lang} title={page["about-team"].title} />

          <div className="content-wrapper pad-none">
            <div className="content-inner">
              <section
                id="team-section"
                className="team-section pad-top-120 pad-bottom-70"
              >
                <h2 className="screen-reader-text">Team</h2>
                <div className="container">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="team-main-wrapper team-grid team-style-1">
                        <div className="row">
                          {data.map(
                            (item: any, index: Key | null | undefined) => (
                              <div key={index} className="col-md-4">
                                <div className="team-inner mb-5">
                                  <div className="team-thumb mb-0 relative">
                                    <div className="team-overlay"></div>
                                    {/* <Image
															src={item.image}
															className="img-fluid thumb w-100"
															width="480" height="485" alt="team-img"
															/> */}
                                    <img
                                      src="images/team/team-6.jpg"
                                      className="img-fluid thumb w-100"
                                      width="480"
                                      height="485"
                                      alt="team-img"
                                    />
                                    <div className="team-overlay-details top-left-overlay typo-white text-center">
                                      <div className="social-icons">
                                        <a href="#">
                                          <span className="ti-facebook"></span>
                                        </a>
                                        <a href="#">
                                          <span className="ti-twitter"></span>
                                        </a>
                                        <a href="#">
                                          <span className="ti-instagram"></span>
                                        </a>
                                        <a href="#">
                                          <span className="ti-linkedin"></span>
                                        </a>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="about-team-details pad-20">
                                    <div className="team-name">
                                      <h3 className="mb-0">{item.name}</h3>
                                    </div>
                                    <div className="team-designation">
                                      <p className="mb-0">{item.division}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
