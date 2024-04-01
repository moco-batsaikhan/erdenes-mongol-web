"use client";
import { Key, useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import "./job_ads.css";
import jobAdsImage from "@/public/img/jobads.png";
import jobAdsContactImage from "@/public/img/jobadsContact.png";
import jobAdsContactImageBack from "@/public/img/jobadsContactback.png";
import { Locale } from "@/i18n.config";

interface MainData {
  transparentImage: string;
}
const JobAds = ({ page, buttons, lang, baseURL }: { page: any; buttons: any, lang: Locale, baseURL: string | undefined }) => {
  const [mainData, setmainData] = useState<MainData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`${baseURL}/api/web-config?lang=${lang}`)
      setmainData(res.data.data)
    };

    fetchData();
}, [baseURL]);
  return (
    <div className="mt-5">
      <section
        className="contact-form-section typo-white section-bg-img o-visible pad-top-80 pad-bottom-160"
        // data-bg="images/bg/bg-2.jpg"
        style={mainData?.transparentImage ? 
          {
            backgroundImage: `url(${mainData?.transparentImage})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          } :
         {
          backgroundImage: `url(${jobAdsImage.src})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-xl-4 pe-xl-4 pb-5 pb-xl-0">
              <div className="flip-box broken-top-115 verticalMove">
                <div className="flip-box-inner imghvr-flip-3d-horz">
                  <div
                    className="flip-box-front"
                    style={{
                      backgroundImage: `url(${jobAdsContactImage.src})`,
                      backgroundSize: "cover",
                      backgroundRepeat: "no-repeat",
                      backgroundColor: "transparent"
                    }}
                  >
                    <div className="flip-box-icon margin-bottom-40">
                      <span className="text-center text-white flip-icon-middle ti-headphone-alt"></span>
                    </div>
                    <h3 className="flip-box-title text-white margin-bottom-30 pl-4 pr-4">
                      {page.home.jobAds.contact.title}
                    </h3>
                    <div className="flip-content text-white pl-3 pr-3">
                      <p>{page.home.jobAds.contact.address}</p>
                      <p>
                        <a className="text-white" href={`tel:${page.home.jobAds.contact.phone}`}>
                          {page.home.jobAds.contact.phone}
                        </a>
                      </p>
                      <p>
                        <a className="text-white" href={`mailto:${page.home.jobAds.contact.email}`}>
                          {page.home.jobAds.contact.email}
                        </a>
                      </p>
                    </div>
                  </div>
                  <div
                    className="flip-box-back"
                    style={{
                      backgroundImage: `url(${jobAdsContactImageBack.src})`,
                      backgroundSize: "cover",
                      backgroundRepeat: "no-repeat",
                    }}
                  >
                    <h3 className="flip-box-title text-dark">
                      {page.home.jobAds.contact.title}
                    </h3>
                    <div className="flip-content pl-3 pr-3">
                      <p>{page.home.jobAds.contact.address}</p>
                      <p>
                        <a href={`tel:${page.home.jobAds.contact.phone}`}>
                          {page.home.jobAds.contact.phone}
                        </a>
                      </p>
                      <p>
                        <a href={`mailto:${page.home.jobAds.contact.email}`}>
                          {page.home.jobAds.contact.email}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-8 ps-xl-4">
              <div className="section-title-wrapper">
                <div className="title-wrap mb-0">
                  <div className="section-title mb-0">
                    <span className="sub-title theme-color text-uppercase">
                      {page.home.jobAds.title}
                    </span>
                    <h2 className="section-title mb-0 margin-top-5 text-white">
                      {page.home.jobAds.title2}
                    </h2>
                  </div>
                  <div className="pad-top-15">
                    <p className="margin-bottom-10 text-white" style={{color:"rgb(255 255 255 / 74%) !important"}}>
                      {page.home.jobAds.description}
                    </p>
                  </div>
                </div>
                <div className="button-section margin-top-25">
                  <Link className="btn btn-default ads-button" href={`/${lang}/job-ads`} title="Learn More">
                    {buttons.more}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JobAds;
