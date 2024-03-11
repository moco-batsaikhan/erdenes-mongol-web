"use client";

import React from 'react';
import CountUp from 'react-countup';

interface AboutProps {
  item:{
    firstNumber: number;
  secondNumber: number;
  fourthNumber: number;
  thirdNumber: number;
  }
  page: any
}

const CounterSection: React.FC<AboutProps> = ({item, page}) => {

  return (
    <section id="counter-section" className="counter-section pad-top-60 pad-bottom-20 bg-rc custom-br section-bg-img">                   
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="row">
              {/* <div className="col-lg-6">
                <div className="title-wrap mb-0">
                  <div className="section-title">
                    <span className="sub-title theme-color text-uppercase">{page.about.titleService}</span>
                    <h2 className="section-title margin-top-5">{page.about.titleService2}</h2>
                    <span className="border-bottom"></span>                                            
                  </div>
                  <div className="pad-top-15">
                    <p className="margin-bottom-20">{page.about.serviceDescription}</p>
                  </div>
                </div>
              </div> */}
              <div className="col-lg-3 align-self-center">
                <div className="counter-wrapper counter-style-2 text-center">
                  <div className="counter-value">
                    <h2 className="theme-color">
                      <span className="counter-suffix">+ 
                      <CountUp end={item.firstNumber} duration={2} />
                      
                      </span>
                    </h2>
                  </div>
                  <div className="counter-details text-center">
                    <div className="counter-title">
                      <p className="mb-0">{page.about.numberTitle}</p>
                    </div>
                  </div>                                                
                </div>
              </div>
              <div className="col-lg-3 align-self-center">
                <div className="counter-wrapper counter-style-2 text-center">
                  <div className="counter-value">
                    <h2 className="theme-color">
                      <span className="counter-suffix">+
                      <CountUp end={item.secondNumber} duration={2} />
                      </span>
                    </h2>
                  </div>
                  <div className="counter-details text-center">
                    <div className="counter-title">
                      <p className="mb-0">{page.about.numberTitleSecond}</p>
                    </div>
                  </div>                                                
                </div>
              </div>
              <div className="col-lg-3 align-self-center">
                <div className="counter-wrapper counter-style-2 text-center">
                  <div className="counter-value">
                    <h2 className="theme-color">
                      <span className="counter-suffix">+ 
                      <CountUp end={item.thirdNumber} duration={2} />
                      
                      </span>
                    </h2>
                  </div>
                  <div className="counter-details text-center">
                    <div className="counter-title">
                      <p className="mb-0">{page.about.numberTitleThird}</p>
                    </div>
                  </div>                                                
                </div>
              </div>
              <div className="col-lg-3 align-self-center">
                <div className="counter-wrapper counter-style-2 text-center">
                  <div className="counter-value">
                    <h2 className="theme-color">
                      <span className="counter-suffix">+ 
                      <CountUp end={item.fourthNumber} duration={2} />
                      
                      </span>
                    </h2>
                  </div>
                  <div className="counter-details text-center">
                    <div className="counter-title">
                      <p className="mb-0">{page.about.numberTitleFourth}</p>
                    </div>
                  </div>                                                
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CounterSection;
