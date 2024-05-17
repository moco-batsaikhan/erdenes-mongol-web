'use client';
import { Key, useEffect, useState } from "react";
import axios from "axios";
import './slogan.css'
import { Locale } from "../../../i18n.config";

interface MainData {
  sloganImage: string;
  sloganText: string
}

const Slogan = ({ lang,page, baseURL }: { lang:Locale, page: any, baseURL: string | undefined}) => {
  const [mainData, setmainData] = useState<MainData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`${baseURL}/api/web-config?lang=${lang}`)
      setmainData(res.data.data)
    };

    fetchData();
}, [baseURL]);

  return (
    <div className='slogan'>
      <section id="get-quote-section" className={mainData?.sloganImage ? "get-quote-section section-bg-img-style" : "get-quote-section section-bg-img section-bg-img-style"} style={mainData?.sloganImage ? {backgroundImage: `url(${mainData?.sloganImage})`} : {}}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row text-left">
            <div className="col-md-12">
              <div className="get-quote-1">
                <div className="title-wrap mb-0">
                  <div className="section-title typo-white margin-bottom-40">
                    <h2 className="title mb-3">{mainData?.sloganText? mainData.sloganText : page.home.slogan}</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Slogan;





