"use client";
import React from "react";
import "./imageSliderComponent.css";
import dynamic from "next/dynamic";
import Image from "next/image";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});
const ImageSliderComponent = (imageURLs: { imageURLs: string[] }) => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-12">
          <div className="">
            <OwlCarousel
              className="blog-main-wrapper blog-style-1"
              responsive={{
                0: { items: 1, nav: false },
                600: { items: 2, nav: false },
                1000: { items: 3, nav: false },
              }}
            >
              {imageURLs.imageURLs.map((item, index) => (
                <div key={index} className="item ">
                  <div className="blog-inner only-image">
                    <div className="blog-thumb relative">
                      <Image
                        loader={() => item}
                        unoptimized={true}
                        src={item}
                        className="img-fluid squared"
                        width={360}
                        height={240}
                        alt="about-img"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </OwlCarousel>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageSliderComponent;
