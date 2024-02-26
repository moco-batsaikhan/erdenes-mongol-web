"use client";
import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import axios from "axios";
import "./currency.css";
import Loader from "../Loader/Loader";

interface CurrencyItem {
  name: string;
  rate: number;
  rateDate: number;
}

const Currency = () => {
  const [data, setData] = useState<CurrencyItem[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://monxansh.appspot.com/xansh.json?currency=USD|EUR|JPY|GBP|RUB|CNY|KRW"
        );
        setData(response.data);
      } catch (error: any) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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
    <div className="marquee">
      <div className="container">
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {data && data.length > 0 ? (
          <div className=" ">
            <Marquee className="track">
              {data.map((item, index) => (
                <div key={index} className="currency-container">
                  <p className="currency-name">{item.name}</p>
                  <p className="currency-rate">{item.rate}</p>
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
