import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import TitleBanner from "@/app/components/page-title-banner/titleBanner";
import Image from "next/image";
import info from "@/public/img/logistic/l-info-1.png";
import info_1 from "@/public/img/logistic/l-info-2.png";

import Logistic_3 from "@/app/components/logistic/logistic_3";
import Logistic_4 from "@/app/components/logistic/logistic_4";
import AboutImage_1 from "@/public/img/logistic/logistic_1.png";
import AboutImage_2 from "@/public/img/logistic/logistic_2.png";
import AboutImage from "@/public/img/logistic/logistic_3.png";
export default async function Logistic({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const { page } = await getDictionary(lang);

  return (
    <>
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <TitleBanner lang={lang} title={page.whatLogistic.title} />
          <div className="content-inner">
            {/* begin */}
            <section className="contact-section pad-bottom-none container-fluid grid !max-w-[1270px]">
              <div className=" py-2 ">
                {/* Col */}
                <div className=" ">
                  <div className="">
                    <div className="contact-box p-4 b-radius-24">
                      {/* logictic */}
                      <div className="grid grid-cols-1">
                        <div className="l-box l-page grid md:grid-cols-1">
                          <div className="">
                            <div className="feature-title ">
                              <h5 className="mb-2 flex justify-center items-center md:justify-start md:items-start">
                                {page.whatLogistic.transportation.title}
                              </h5>
                            </div>
                            <div className="">
                              <div className="sm:grid sm:grid-cols-1">
                                <div className="lg:flex ">
                                  {/*Sermon Thumb*/}
                                  <div className="sermon-thumb pr-5 ">
                                    <Image
                                      src={AboutImage_1}
                                      className="img-fluid"
                                      alt="sermon-img"
                                      width={560}
                                      height={460}
                                    />
                                  </div>
                                  <div className="media-body pad-tb-20 text-[#586772]">
                                    <div className="sermon-details text-justify">
                                      <p>
                                        {
                                          page.whatLogistic.transportation
                                            .description_1
                                        }
                                      </p>
                                      <div className="sermon-info mt-2 pb-1">
                                        <ul>
                                          <li>
                                            <span className="title text-justify">
                                              {
                                                page.whatLogistic.transportation
                                                  .description_2
                                              }
                                            </span>{" "}
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="l-box l-page grid md:grid-cols-1">
                          <div className="">
                            <div className="feature-title">
                              <h5 className="mb-2  flex justify-center items-center md:justify-start md:items-start">
                                {page.whatLogistic.RoadRepair.title}
                              </h5>
                            </div>
                            <div className="">
                              <div className="sm:grid sm:grid-cols-1">
                                <div className="lg:flex">
                                  {/*Sermon Thumb*/}
                                  <div className="sermon-thumb pr-5 ">
                                    <Image
                                      src={AboutImage_2}
                                      className="img-fluid"
                                      alt="sermon-img"
                                      width={560}
                                      height={460}
                                    />
                                  </div>
                                  <div className="media-body pad-tb-20 text-[#586772]">
                                    <div className="sermon-details">
                                      <p className="text-justify">
                                        {
                                          page.whatLogistic.RoadRepair
                                            .description_1
                                        }
                                      </p>
                                      <div className="sermon-info mt-2 pb-1">
                                        <ul>
                                          <li>
                                            <span className="title text-justify">
                                              {
                                                page.whatLogistic.RoadRepair
                                                  .description_2
                                              }
                                            </span>{" "}
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="l-box l-page">
                        <table className="table w-full table-bordered  text-center ">
                          <thead className="bg-[#4E4B66] ">
                            <tr>
                              <th scope="col" colSpan={2}>
                                2015
                              </th>
                              <th scope="col" colSpan={2}>
                                2016
                              </th>
                              <th scope="col" colSpan={2}>
                                2017
                              </th>
                            </tr>
                          </thead>
                          <tbody className="text-[#051C2C]">
                            <tr>
                              <td>
                                {page.whatLogistic.tableInfo_1.info_1.Budget}
                              </td>
                              <td>
                                {
                                  page.whatLogistic.tableInfo_1.info_1
                                    .Performance
                                }
                              </td>
                              <td>
                                {page.whatLogistic.tableInfo_1.info_2.Budget}
                              </td>
                              <td>
                                {" "}
                                {
                                  page.whatLogistic.tableInfo_1.info_2
                                    .Performance
                                }
                              </td>
                              <td>
                                {page.whatLogistic.tableInfo_1.info_3.Budget}
                              </td>
                              <td>
                                {" "}
                                {
                                  page.whatLogistic.tableInfo_1.info_3
                                    .Performance
                                }
                              </td>
                            </tr>
                            <tr>
                              <td>
                                {page.whatLogistic.tableInfo_1.info_1.totel_1}
                              </td>
                              <td>
                                {" "}
                                {page.whatLogistic.tableInfo_1.info_1.totel_2}
                              </td>
                              <td>
                                {" "}
                                {page.whatLogistic.tableInfo_1.info_2.totel_1}
                              </td>
                              <td>
                                {" "}
                                {page.whatLogistic.tableInfo_1.info_2.totel_2}
                              </td>
                              <td>
                                {" "}
                                {page.whatLogistic.tableInfo_1.info_3.totel_1}
                              </td>
                              <td>
                                {" "}
                                {page.whatLogistic.tableInfo_1.info_3.totel_2}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <>
                        {/* TW Elements is free under AGPL, with commercial license required for specific uses. See more details: https://tw-elements.com/license/ and contact us for queries at tailwind@mdbootstrap.com */}

                        <div className="l-box l-page grid md:grid-cols-1">
                          <div className="">
                            <div className="feature-title">
                              <h5 className="mb-2 flex justify-center items-center md:justify-start md:items-start">
                                {page.whatLogistic.Shipping.title}
                              </h5>
                            </div>
                            <div className="">
                              <div className="sm:grid sm:grid-cols-1">
                                <div className="lg:flex">
                                  {/*Sermon Thumb*/}
                                  <div className="sermon-thumb pr-5 ">
                                    <Image
                                      src={AboutImage}
                                      className="img-fluid"
                                      alt="sermon-img"
                                      width={560}
                                      height={460}
                                    />
                                  </div>
                                  <div className="media-body pad-tb-20 text-[#586772]">
                                    <div className="sermon-details text-justify">
                                      <p>
                                        {
                                          page.whatLogistic.Shipping
                                            .description_1
                                        }
                                      </p>
                                      <div className="sermon-info mt-2 pb-1">
                                        <ul>
                                          <li>
                                            <span className="title">
                                              {
                                                page.whatLogistic.Shipping
                                                  .description_2
                                              }
                                            </span>{" "}
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="l-box l-page">
                          <table className="table w-full table-bordered  text-center">
                            <thead className="">
                              <tr>
                                <th scope="col">
                                  {page.whatLogistic.tableInfo_2.info_1.number}
                                </th>
                                <th scope="col">
                                  {" "}
                                  {page.whatLogistic.tableInfo_2.info_2.year}
                                </th>
                                <th scope="col">
                                  {" "}
                                  {page.whatLogistic.tableInfo_2.info_3.Budget}
                                </th>
                              </tr>
                            </thead>
                            <tbody className="text-[#051C2C]">
                              <tr>
                                <td>1</td>
                                <td>2014</td>
                                <td>6’531’977.04</td>
                              </tr>
                              <tr>
                                <td>2</td>
                                <td>2015</td>
                                <td>5’348’661.08</td>
                              </tr>
                              <tr>
                                <td>3</td>
                                <td>2016</td>
                                <td>14’894’437.70</td>
                              </tr>
                              <tr>
                                <td>4</td>
                                <td>2017-07-31</td>
                                <td>14’443’096.11</td>
                              </tr>
                              <tr>
                                <td colSpan={2}>
                                  {" "}
                                  {page.whatLogistic.tableInfo_2.info_1.sum}
                                </td>
                                <td>41’218’171.93</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="l-box l-page grid md:grid-cols-1">
                          <div className="">
                            <div className="feature-title">
                              <h5 className="mb-2 flex justify-center items-center md:justify-start md:items-start">
                                {page.whatLogistic.Energy.title}
                              </h5>
                            </div>
                            <div className="">
                              <div className="sm:grid sm:grid-cols-1">
                                <div className="lg:flex">
                                  {/*Sermon Thumb*/}
                                  <div className="sermon-thumb pr-5 ">
                                    <Image
                                      src={AboutImage}
                                      className="img-fluid"
                                      alt="sermon-img"
                                      width={560}
                                      height={460}
                                    />
                                  </div>
                                  <div className="media-body pad-tb-20 text-[#586772]">
                                    <div className="sermon-details text-justify">
                                      <p>
                                        {page.whatLogistic.Energy.description_1}
                                      </p>
                                      <div className="sermon-info mt-2 pb-1">
                                        <ul>
                                          <li>
                                            <span className="title  text-justify">
                                              {
                                                page.whatLogistic.Energy
                                                  .description_2
                                              }
                                            </span>{" "}
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* tr */}

                        {/* tr */}
                      </>
                    </div>
                    <div className="pt-20 ">
                      <div className="contact-box  b-radius-24 p-4">
                        <div className="l-box l-page typo-white">
                          <div className="feature-content grid-cols-2">
                            <div className="feature-title">
                              <h5 className="mb-4">
                                {page.whatLogistic.road.title}
                              </h5>
                            </div>
                            <div className="">
                              <div className="sermons-thumb relative">
                                <div className="media sermon-inner  margin-bottom-40 pad-tb-none relative">
                                  {/*Sermon Thumb*/}
                                  <div className="sermon-thumb pr-5 ">
                                    <Image
                                      src={info}
                                      className="img-fluid"
                                      alt="sermon-img"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="py-20">
                      <div className="contact-box p-4  b-radius-24">
                        <div className="l-box l-page typo-white">
                          <div className="feature-content grid-cols-2">
                            <div className="feature-title">
                              <h5 className="mb-4">
                                {page.whatLogistic.nowInfo.title}
                              </h5>
                            </div>
                            <div className="">
                              <div className="sermons-thumb relative">
                                <div className="media sermon-inner  margin-bottom-40 pad-tb-none relative">
                                  {/*Sermon Thumb*/}
                                  <div className="sermon-thumb pr-5 ">
                                    <Image
                                      src={info_1}
                                      className="img-fluid"
                                      alt="sermon-img"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
