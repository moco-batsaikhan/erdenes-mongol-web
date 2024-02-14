"use client";
import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import axios from "axios";
import "./news.css";
import { width } from "@amcharts/amcharts4/.internal/core/utils/Utils";

const News = () => {
  return (
    <div>
      <div className="row">
        <div className="col-md-12">
          <div className="title-wrap text-center">
            <div className="section-title">
              <span className="sub-title theme-color text-uppercase">
                Our Blog
              </span>
              <h2 className="section-title margin-top-5">Latest Posts</h2>
              <span className="border-bottom center"></span>
            </div>
          </div>
          <div className="row">
            <div
              className="owl-carousel blog-main-wrapper blog-style-1 owl-loaded owl-drag"
              data-loop="1"
              data-nav="0"
              data-dots="1"
              data-autoplay="0"
              data-autoplaypause="1"
              data-autoplaytime="5000"
              data-smartspeed="1000"
              data-margin="30"
              data-items="3"
              data-items-tab="2"
              data-items-mob="1"
            >
              <div className="owl-stage-outer">
                <div
                  className="owl-stage"
                  // style="transform: translate3d(-1170px, 0px, 0px); transition: all 1s ease 0s; width: 3900px;"
                >
                  <div
                    className="owl-item cloned"
                    // style="width: 360px; margin-right: 30px;"
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid2.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Spirit Of The Lord Is, From The New Life
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="owl-item cloned"
                    // style="width: 360px; margin-right: 30px;"
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid3.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Help End the Water Crisis For Families
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="owl-item cloned"
                    // style="width: 360px; margin-right: 30px;"
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid4.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Pray for Help to Save Mattia’s Life
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="owl-item active"
                    // style="width: 360px; margin-right: 30px;"
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid1.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Giving Back – Uganda Training Centers
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="owl-item active"
                    // style="width: 360px; margin-right: 30px;"
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid2.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Spirit Of The Lord Is, From The New Life
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="owl-item active"
                    // style="width: 360px; margin-right: 30px;"
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid3.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Help End the Water Crisis For Families
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="owl-item"
                    // style="width: 360px; margin-right: 30px;"
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid4.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Pray for Help to Save Mattia’s Life
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="owl-item cloned"
                    // style="width: 360px; margin-right: 30px;"
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid1.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Giving Back – Uganda Training Centers
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="owl-item cloned"
                    // style="width: 360px; margin-right: 30px;"
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid2.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Spirit Of The Lord Is, From The New Life
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="owl-item cloned"
                    style={{ width: "360px", marginRight: "30px" }}
                  >
                    <div className="item">
                      <div className="blog-inner">
                        <div className="blog-thumb relative">
                          {/* <img src="images/blog/blog-grid/blog-grid3.jpg" className="img-fluid" width="768" height="600" alt="blog-img"> */}
                          <div className="top-meta">
                            <ul className="top-meta-list">
                              <li>
                                <div className="post-date">
                                  <a href="blog-single.html">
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
                              <a href="blog-single.html" className="blog-name">
                                Help End the Water Crisis For Families
                              </a>
                            </h4>
                          </div>
                          <div className="post-desc mt-2">
                            <div className="blog-link">
                              <a
                                target="_blank"
                                href="blog-single.html"
                                className="link font-w-500"
                              >
                                Read More
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="owl-nav disabled">
                <button type="button" role="presentation" className="owl-prev">
                  <span aria-label="Previous">‹</span>
                </button>
                <button type="button" role="presentation" className="owl-next">
                  <span aria-label="Next">›</span>
                </button>
              </div>
              <div className="owl-dots">
                <button role="button" className="owl-dot active">
                  <span></span>
                </button>
                <button role="button" className="owl-dot">
                  <span></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
