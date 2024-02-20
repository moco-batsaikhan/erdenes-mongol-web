'use client';
import React, { useEffect, useState } from 'react';
import './slogan.css'
import '../../main-styles/color-styles.css'
import '../../main-styles/style.css'
import Image from 'next/image';
import Banner from '../../../../public/img/slogan.png'
import { Locale } from '@/i18n.config';




const Slogan = ({ page }: { page: any }) => {
  return (
    <div className='slogan'>
      <section id="get-quote-section" className="get-quote-section section-bg-img" >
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





