"use client";
import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import axios from "axios";
import "./currency.css";
import { format } from "date-fns";
import Loader from "../Loader/Loader";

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

  console.log("dataaaa", mnCurrency)

  if (!data) {
    return (
        <div className="page-wrapper">
            <div className="row">
                <div className="col-md-12">
                    <Loader/>;
                </div>
            </div>
        </div>
    )
  }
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
                      <div>
                        <p className="currency-name">{item.name}</p>
                        <p className="currency-rate">{item.rate}</p>
                      </div>
                      {item.rate_changes > 0 ? 
                      <div className="change-green">
                        <p >{item.rate_changes}</p>
                        <span className="ti-angle-up"></span>
                      </div> : 
                      <div className="change-red">
                        <p >{item.rate_changes}</p>
                        <span className="ti-angle-down"></span>
                      </div>}
                      
                    </div>
                  ))}
                </Marquee>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="container">
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {enCurrency && enCurrency.length > 0 ? (
          <div className=" ">
            <Marquee className="track">
              {enCurrency.map((item, index) => (

                <div key={index} className="currency-en">
                  <p className="currency-name">{item.name}</p>
                  <p className="currency-rate">{item.rate}</p>
                  

                  {item.rate_changes > 0 ? 
                      <div className="exchange-green exchange">
                      <span className="ti-angle-up"></span>
                      <p >{item.rate_changes}</p>
                    </div>: 
                      <div className="exchange-red exchange">
                      <span className="ti-angle-down"></span>
                      <p >{item.rate_changes}</p>
                    </div>}
                  
                </div>
              ))}
            </Marquee>
          </div>
        ) : null}
      </div>

    </div>
    
  );
};

export default Currency;


{/*  */}