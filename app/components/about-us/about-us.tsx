import { Key, useEffect, useState } from "react";
import axios from "axios";
import "./about-us.css";
import { Locale } from "@/i18n.config";


interface data {
  imageUrl: string;
  description: string;
  vision: string;
  principles: string;

}

const AboutUs = async ({ lang, page, buttons, baseURL }: { lang: Locale, page: any, buttons:any, baseURL: any }) => {

  const [data, setData] = useState<data | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`${baseURL}/api/about-us/about-company?lang=${lang}`)
      setData(res.data.data)
    };

    fetchData();
}, [baseURL]);

  return (
    <div className="mb-5 mt-2 container">
      <div className="row">
        <div className="col-xl-6 align-self-center">
          <div className="about-wrap relative">
            <div className="about-wrap-inner">
              <div className="about-wrap-details">
                <div className="text-center">
                  <div className="about-img bf-pattern mb-5 mb-xl-0">
                    <img
                      src={data?.imageUrl}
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
              <p className="margin-bottom-20">{data?.description}</p>
            </div>
          </div>
          <div className="row">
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
                    <p className="mb-0">{data?.vision}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="feature-box-wrap f-box-style-1 mb-md-0 mb-sm-4 relative">
                <div className="feature-box-details">
                  <div className="feature-icon margin-bottom-25">
                    <span className="ti-flag b-radius-50 d-block about-icon"></span>
                  </div>
                  <div className="feature-content">
                    <div className="feature-title relative margin-bottom-15">
                      <h4>{page.home.about.mission.title}</h4>
                    </div>
                    <pre className="box-size mb-0">{data?.principles}</pre>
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
                    <pre className="box-size mb-0">{data?.vision}</pre>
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
