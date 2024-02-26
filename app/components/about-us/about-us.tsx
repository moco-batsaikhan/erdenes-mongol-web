import React from "react";
import Image from "next/image";
import AboutImage from "@/public/img/about.png";
import "./about-us.css";
import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";

const AboutUs = async ({ lang }: { lang: Locale }) => {
  const { page, buttons } = await getDictionary(lang);
  return (
    <div className="mb-5 mt-2 container">
      <div className="row">
        <div className="col-xl-6 align-self-center">
          <div className="about-wrap relative">
            <div className="about-wrap-inner">
              <div className="about-wrap-details">
                <div className="text-center">
                  <div className="about-img bf-pattern mb-5 mb-xl-0">
                    <Image
                      src={AboutImage}
                      className="ct-br-img ml-0 mb-5"
                      alt="about-img"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-6 px-3 ps-xl-0">
          <div className="title-wrap margin-bottom-30">
            <div className="section-title">
              <span className="sub-title theme-color text-uppercase">
                {page.home.about.title}
              </span>
              <h2 className="section-title margin-top-5">
                {page.home.about.title2}
              </h2>
            </div>
            <div className="pad-top-15">
              <p className="margin-bottom-20">{page.home.about.description}</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <div className="feature-box-wrap f-box-style-1 mb-md-0 mb-sm-4 relative">
                <div className="feature-box-details">
                  <div className="feature-icon margin-bottom-25">
                    <span className="ti-heart b-radius-50 d-block about-icon"></span>
                  </div>
                  <div className="feature-content">
                    <div className="feature-title relative margin-bottom-15">
                      <h4>{page.home.about.mission.title}</h4>
                    </div>
                    <p className="mb-0">{page.home.about.mission.description}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="feature-box-wrap f-box-style-1 relative">
                <div className="feature-box-details">
                  <div className="feature-icon margin-bottom-25">
                    <span className="ti-book b-radius-50 d-block about-icon"></span>
                  </div>
                  <div className="feature-content">
                    <div className="feature-title relative margin-bottom-15">
                      <h4>{page.home.about.vision.title}</h4>
                    </div>
                    <p className="mb-0">{page.home.about.vision.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="button-section margin-top-35">
            <a
              className="btn btn-default about-btn"
              href={`/${lang}/about/about-company`}
              title="Learn More"
            >
              {buttons.more}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
