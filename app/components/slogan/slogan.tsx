'use client';
import React from 'react';
import './slogan.css'
import Image from 'next/image';




const Slogan = ({ page, mainData }: { page: any, mainData: any }) => {
  return (
    <div className='slogan'>
      <section id="get-quote-section" className="get-quote-section section-bg-img" style={{backgroundImage: `url(${mainData.sloganImage})`}}>
      <div className="slogan-img">
          {/* <Image  src={mainData.sloganImage} className="img-fluid" alt="slogan image" /> */}
      </div>
        <div className="overlay"></div>
        <div className="container">
          <div className="row text-left">
            <div className="col-md-12">
              <div className="get-quote-1">
                <div className="title-wrap mb-0">
                  <div className="section-title typo-white margin-bottom-40">
                    <h2 className="title mb-3">{page.home.slogan}</h2>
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





