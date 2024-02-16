import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import TitleBanner from "../../components/page-title-banner/titleBanner";
import Image from "next/image";
import AboutImage from "../../../../public/img/logistic/logistic_1.png";
import AboutImage2 from "../../../../public/img/about-2.png";
import Cover from "../../../../public/img/cover.png";
import info from "../../../../public/img/logistic/l-info-1.png";
import info_1 from "../../../../public/img/logistic/l-info-2.png";
import Logistic_1 from "../../components/logistic/logistic_1";
import Logistic_2 from "../../components/logistic/logistic_2";
import Logistic_3 from "../../components/logistic/logistic_3";
import Logistic_4 from "../../components/logistic/logistic_4";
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
          <TitleBanner lang={lang} bgImage={Cover} title={page.about.title} />
          <div className="content-inner">
            {/* begin */}
            <section
              id="contact-section"
              className="contact-section pad-bottom-none container-fluid grid !max-w-[1270px]"
            >
              <div className=" py-2 ">
                {/* Col */}
                <div className=" pt-5">
                  <div className="sermons-thumb  relative ">
                    <div className="contact-box b-radius-24">
                      {/* logictic */}
                      <Logistic_1 />
                      <Logistic_2 />
                      <div className="l-box l-page">
                        <table className="table table-bordered  text-center">
                          <thead>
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
                          <tbody>
                            <tr>
                              <td>Төсөв</td>
                              <td>Гүйцэтгэл</td>
                              <td>Төсөв</td>
                              <td>Гүйцэтгэл</td>
                              <td>Төсөв</td>
                              <td>Гүйцэтгэл</td>
                            </tr>
                            <tr>
                              <td>5.5 тэрбум</td>
                              <td>3.2 тэрбум</td>
                              <td>5.6 тэрбум</td>
                              <td>5.1 тэрбум</td>
                              <td>12.7 тэрбум</td>
                              <td>-</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <>
                        {/* TW Elements is free under AGPL, with commercial license required for specific uses. See more details: https://tw-elements.com/license/ and contact us for queries at tailwind@mdbootstrap.com */}

                        <Logistic_3 />
                        <div className="l-box l-page">
                          <table className="table table-bordered  text-center">
                            <thead>
                              <tr>
                                <th scope="col">Д/Д</th>
                                <th scope="col">Он</th>
                                <th scope="col">Нүүрсний жин /тонн/</th>
                              </tr>
                            </thead>
                            <tbody>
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
                                <td colSpan={2}>Нийт</td>
                                <td>41’218’171.93</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <Logistic_4 />
                        {/* tr */}

                        {/* tr */}
                      </>
                    </div>
                    <div className="pt-20">
                      <div className="contact-box  b-radius-24">
                        <div className="l-box l-page typo-white">
                          <div className="feature-content grid-cols-2">
                            <div className="feature-title">
                              <h5 className="mb-2">АВТО ЗАМЫН ТАНИЛЦУУЛГА</h5>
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
                    <div className="pt-20">
                      <div className="contact-box  b-radius-24">
                        <div className="l-box l-page typo-white">
                          <div className="feature-content grid-cols-2">
                            <div className="feature-title">
                              <h5 className="mb-2">АВТО ЗАМЫН ТАНИЛЦУУЛГА</h5>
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
