"use client";
import React from "react";
import "./news.css";
import dynamic from "next/dynamic";
import Image from "next/image";
import AboutImage from "@/public/img/test.png";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

const News = async ({ page }: { page: any }) => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-12">
          <div className="title-wrap text-center">
            <div className="section-title">
              <span className="sub-title theme-color text-uppercase">
                {page.home.news.title}
              </span>
              <h2 className="section-title margin-top-5">
                {page.home.news.title2}
              </h2>
            </div>
          </div>
          <div className="">
            <OwlCarousel className="blog-main-wrapper blog-style-1">
              <div className="item ">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 21, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Spirit Of The Lord Is, From The New Life
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item ">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 20, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Help End the Water Crisis For Families
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item ">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 19, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Pray for Help to Save Mattia’s Life
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item ">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 21, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Giving Back – Uganda Training Centers
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item ">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 21, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Spirit Of The Lord Is, From The New Life
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item ">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 20, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Help End the Water Crisis For Families
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 19, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Pray for Help to Save Mattia’s Life
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item ">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 21, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Giving Back – Uganda Training Centers
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item ">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 21, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Spirit Of The Lord Is, From The New Life
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item ">
                <div className="blog-inner">
                  <div className="blog-thumb relative">
                    <Image
                      src={AboutImage}
                      className="img-fluid squared"
                      width={360}
                      height={240}
                      alt="about-img"
                    />
                    <div className="top-meta">
                      <ul className="top-meta-list">
                        <li>
                          <div className="post-date">
                            <a href="#">
                              <i className="ti-calendar"></i> Oct 20, 2019
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog-details">
                    <div className="blog-title">
                      <h4 className="margin-bottom-10">
                        <a href="#" className="blog-name">
                          Help End the Water Crisis For Families
                        </a>
                      </h4>
                    </div>
                    <div className="post-desc mt-2">
                      <div className="blog-link">
                        <a target="_blank" href="#" className="link font-w-500">
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </OwlCarousel>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
