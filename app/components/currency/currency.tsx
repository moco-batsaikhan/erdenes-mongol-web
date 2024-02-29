"use client";
import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import axios from "axios";
import "./currency.css";
import { format } from "date-fns";
import Loader from "../Loader/Loader";
import dynamic from "next/dynamic";
import Image from 'next/image';
import ArrowUp from "@/public/img/arrow-up.svg"
import ArrowDown from "@/public/img/arrow-down.svg"
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";


const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

interface CurrencyItem {
  file: any;
  enFile: any;
  currencyDate: string;
}

interface CurrencyFile {
  name: string;
  rate: string;
  rate_date: string;
  rate_changes: number
}


const Currency = ({page, baseURL}: {page: any, baseURL: string | undefined;}) => {

  
  const [data, setData] = useState<CurrencyItem[] | null>(null);
  const [mnCurrency, setMnCurrency] = useState<CurrencyFile[] | null>(null);
  const [enCurrency, setEnCurrency] = useState<CurrencyFile[] | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const currentDate = new Date();
  const formattedDate = format(currentDate, 'yyyy-MM-dd');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${baseURL}/api/currency?date=${formattedDate}`
        );
        setData(response.data.data);
        setMnCurrency(response.data.data.file);
        setEnCurrency(response.data.data.enFile);
      } catch (error: any) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 930);
    };

    handleResize(); 
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  


  return (
    <div className="currency-section">
      <div className="marquee">
        <div className="container">
          <div className="content">
            <div className="text-start head">
              <div className="section-title">
                <h2 className="section-title margin-top-5">
                  {page.home.currency.title2}
                </h2>
              </div>
            </div>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {mnCurrency && mnCurrency.length > 0 ? (
              <div className=" ">
                <Marquee className="track">
                  {mnCurrency.map((item, index) => (
                    <div key={index} className="currency-container">
                      <div className="item-container">
                        <p className="currency-name">{item.name}</p>
                        <p className="currency-rate">{item.rate}</p>
                      </div>
                      {item.rate_changes > 0 ? 
                      <div className="change-green">
                        <p >{item.rate_changes}%</p>
                        <img src={ArrowUp.src} alt="icon"/>
                      </div> : 
                      <div className="change-red">
                        <p >{item.rate_changes}%</p>
                        <img src={ArrowDown.src} alt="icon"/>
                      </div>}
                      
                    </div>
                  ))}
                </Marquee>
              </div>
            ) : <Loader/>}
          </div>
        </div>
      </div>

      {isMobile ? (
        <>
  {enCurrency && enCurrency.length > 0 ? (
    <div className="container">
    {data ? (
      <OwlCarousel
      className="blog-main-wrapper blog-style-1"
      responsive={{
        0: { items: 2, nav: false },
      }}
      nav={false}
      dots={false} 
    >
      {enCurrency.map((item, index) => (
        <div key={index} className="currency-en">
          <div className="currency-en-head">
            <p className="exchange-text">{item.name}</p>
            <p className="exchange-text">{item.rate}</p>
          </div>
          
          {item.rate_changes > 0 ? (
            <div className="exchange-green exchange">
              <img src={ArrowUp.src} alt="icon"/>
              <p>{item.rate_changes}%</p>
            </div>
          ) : (
            <div className="exchange-red exchange">
              <img src={ArrowDown.src} alt="icon"/>
              <p>{item.rate_changes}%</p>
            </div>
          )}
        </div>
      ))}
    </OwlCarousel>
    ) : null}
  </div>
  ) : <Loader/>}
  </>
          ): <>
          {enCurrency && enCurrency.length > 0 ? (
    <div className="container">
    {data ? (
      <OwlCarousel
      className="blog-main-wrapper blog-style-1"
      responsive={{
        0: { items: 6, nav: false },
      }}
      nav={false}
      dots={false} 
    >
      {enCurrency.map((item, index) => (
        <div key={index} className="currency-en">
          <div className="currency-en-head">
            <p className="exchange-text">{item.name}</p>
            <p className="exchange-text">{item.rate}</p>
          </div>
          
          {item.rate_changes > 0 ? (
            <div className="exchange-green exchange">
              <img src={ArrowUp.src} alt="icon" style={{ filter: 'brightness(0) saturate(100%) invert(48%) sepia(97%) saturate(253%) hue-rotate(131deg) brightness(104%) contrast(90%)' }}/>
              <p>{item.rate_changes}%</p>
            </div>
          ) : (
            <div className="exchange-red exchange">
              <img src={ArrowDown.src} alt="icon" style={{ filter: 'brightness(0) saturate(100%) invert(29%) sepia(87%) saturate(850%) hue-rotate(2deg) brightness(108%) contrast(120%)' }} />
              <p>{item.rate_changes}%</p>
            </div>
          )}
        </div>
      ))}
    </OwlCarousel>
    ) : null}
  </div>
  ) : <Loader/>}
          
          </>}

    </div>
    
  );
};

export default Currency;



