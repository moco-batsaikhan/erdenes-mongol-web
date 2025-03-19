'use client'
import axios from "axios";
import { useEffect, useState, useRef } from "react";
import Loader from "../Loader/Loader";
import { Locale } from "@/i18n.config";

export default function History({
  baseURL,
  page,
  lang
}: {
  baseURL: string | undefined;
  page: any,
  lang: Locale,
}) {
  const [data, setData] = useState<any | null>(null);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const timelineRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/development-history?lang=${lang}`
      );
      setData(response.data.data);
      if (response.data.data && response.data.data.length > 0) {
        setSelectedYear(response.data.data[0].year);
      }
    };

    fetchData();
  }, []);

  const scrollToYear = (year: string) => {
    setSelectedYear(year);
    const element = timelineRefs.current[year];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!data) return <Loader />;

  return (
    <div className="container">
      <div className="row">
          {/* Left sidebar with year tabs */}
        <div className="col-lg-3">
          <div className="year-tabs">
            {[...data].sort((a, b) => b.year - a.year).map((item: any) => (
              <div
                key={item.year}
                className={`year-tab ${selectedYear === item.year ? 'active' : ''}`}
                onClick={() => scrollToYear(item.year)}
              >
                {item.year}
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-9">
          <div className="timeline-wrapper">
            <div className="timeline">
              <div className="timeline-line"></div>
              {data.map((item: any) => (
                <div 
                  className="timeline-item" 
                  key={item.id}
                  ref={el => timelineRefs.current[item.year] = el}
                >
                  <div className="pin-wrapper">
                    <div className="pin">
                      <div className="hole"></div>
                    </div>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-year">{item.year}</div>
                    {Object.values(item.data).map((data: any, index: number) => (
                      <div className="mt-3" key={index}>
                        <div className="timeline-month">
                          {data.Month} {page['development-history'].month}
                        </div>
                        <div className="timeline-description">{data.description}.</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side content */}
        {/* <div className="col-lg-9">
          <div className="timeline">
            <div className="timeline-line"></div>
              {data.map((item: any) => (
                <div 
                  className="timeline-item" 
                  key={item.id}
                  ref={el => timelineRefs.current[item.year] = el}
                >
                  <div className="pin">
                    <div className="hole"></div>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-year">{item.year}</div>
                    {Object.values(item.data).map((data: any, index: number) => (
                      <div className="mt-3" key={index}>
                        <div className="timeline-month">
                          {data.Month} {page['development-history'].month}
                        </div>
                        <div className="timeline-description">{data.description}.</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div> */}
      </div>
    </div>
  );
}