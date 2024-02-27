import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import TitleBanner from "@/app/components/page-title-banner/titleBanner";
import { WhatInfoData, WhatInfoDataList } from "../what-we-do/data";
import WhatWeDo_2 from "../../components/what-we-do/what-we-do-2";
import what_1 from "@/public/img/what-we-do/whatWeDo.png";
import Image from "next/image";
import Link from "next/link";

// import whatWeDo_2 from "../../components/what-we-do/what-we-do-2";
export default async function AboutWhat({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const { page } = await getDictionary(lang);

  return (
    <>
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <TitleBanner lang={lang} title={page.what.title} />
          <div className="content-inner">
            <section id="" className="">
              <div className="content-wrapper pad-none">
                <div className="content-inner">
                  {/* Blog Section */}

                  <div className="container">
                    <div className="containers  justify-center items-center">
                      <p className="  container-fluid grid !max-w-[850px]  ">
                        {page.what.description_1}
                      </p>
                      <p className="pb-10  container-fluid grid !max-w-[850px] ">
                        {page.what.description_2}
                      </p>
                    </div>
                    {/* Blog Main Wrap */}

                    <div className="grid md:grid-cols-2">
                      {/* Col */}
                      {/* Col */}
                      <div className="p-3 ">
                        {/*Blog Inner*/}
                        <div className=" ">
                          {/*Media*/}
                          <div className="media list-post border shadow-xl rounded ">
                            <div className="blog-thumb ">
                              <Image
                                src={what_1}
                                className="img-fluid  rounded"
                                width={210}
                                height={310}
                                alt="blog-img"
                              />
                            </div>
                            <div className="media-body pad-tb-20 p-4 ">
                              <div className="top-meta mb-2">
                                <h6 className="margin-bottom-10">
                                  {page.what.logistic_1.title}
                                </h6>
                              </div>
                              <div className="blog-title">
                                <p className="margin-bottom-10">
                                  <p className="blog-name text-[#586772]">
                                    {page.what.logistic_1.description}
                                  </p>
                                </p>
                              </div>
                              <div className="post-meta bottom-meta ">
                                <div className="sermon-link ">
                                  <Link
                                    href={`/${lang}/what-we-do/logistic`}
                                    as={`/${lang}/what-we-do/logistic`}
                                    className="link theme-color underline underline-offset-4"
                                  >
                                    {page.what.logistic_1.button}
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/*Blog Inner Ends*/}
                      </div>
                      <div className="p-3 ">
                        {/*Blog Inner*/}
                        <div className=" ">
                          {/*Media*/}
                          <div className="media list-post border shadow-xl rounded ">
                            <div className="blog-thumb ">
                              <Image
                                src={what_1}
                                className="img-fluid  rounded"
                                width={210}
                                height={310}
                                alt="blog-img"
                              />
                            </div>
                            <div className="media-body pad-tb-20 p-4 ">
                              <div className="top-meta mb-2">
                                <h6 className="margin-bottom-10">
                                  {page.what.logistic_2.title}
                                </h6>
                              </div>
                              <div className="blog-title">
                                <p className="margin-bottom-10">
                                  <p className="blog-name text-[#586772]">
                                    {page.what.logistic_2.description}
                                  </p>
                                </p>
                              </div>
                              <div className="post-meta bottom-meta ">
                                <div className="sermon-link ">
                                  <Link
                                    href={`/${lang}/news/section/5 `}
                                    as={`/${lang}/news/section/5 `}
                                    className="link theme-color underline underline-offset-4"
                                  >
                                    {page.what.logistic_2.button}
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/*Blog Inner Ends*/}
                      </div>
                      <div className="p-3 ">
                        {/*Blog Inner*/}
                        <div className=" ">
                          {/*Media*/}
                          <div className="media list-post border shadow-xl rounded ">
                            <div className="blog-thumb ">
                              <Image
                                src={what_1}
                                className="img-fluid  rounded"
                                width={210}
                                height={310}
                                alt="blog-img"
                              />
                            </div>
                            <div className="media-body pad-tb-20 p-4 ">
                              <div className="top-meta mb-2">
                                <h6 className="margin-bottom-10">
                                  {page.what.logistic_3.title}
                                </h6>
                              </div>
                              <div className="blog-title">
                                <p className="margin-bottom-10">
                                  <p className="blog-name text-[#586772]">
                                    {page.what.logistic_3.description}
                                  </p>
                                </p>
                              </div>
                              <div className="post-meta bottom-meta ">
                                <div className="sermon-link ">
                                  <Link
                                    href={`/${lang}/news/section/8 `}
                                    as={`/${lang}/news/section/8`}
                                    className="link theme-color underline underline-offset-4"
                                  >
                                    {page.what.logistic_2.button}
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/*Blog Inner Ends*/}
                      </div>
                      <div className="p-3 ">
                        {/*Blog Inner*/}
                        <div className=" ">
                          {/*Media*/}
                          <div className="media list-post border shadow-xl rounded ">
                            <div className="blog-thumb ">
                              <Image
                                src={what_1}
                                className="img-fluid  rounded"
                                width={210}
                                height={310}
                                alt="blog-img"
                              />
                            </div>
                            <div className="media-body pad-tb-20 p-4 ">
                              <div className="top-meta mb-2">
                                <h6 className="margin-bottom-10">
                                  {page.what.logistic_4.title}
                                </h6>
                              </div>
                              <div className="blog-title">
                                <p className="margin-bottom-10">
                                  <p className="blog-name text-[#586772]">
                                    {page.what.logistic_4.description}
                                  </p>
                                </p>
                              </div>
                              <div className="post-meta bottom-meta ">
                                <div className="sermon-link ">
                                  <Link
                                    href={`/${lang}/news/section/9 `}
                                    as={`/${lang}/news/section/9 `}
                                    className="link theme-color underline underline-offset-4"
                                  >
                                    {page.what.logistic_2.button}
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/*Blog Inner Ends*/}
                      </div>
                      <div className="p-3 ">
                        {/*Blog Inner*/}
                        <div className=" ">
                          {/*Media*/}
                          <div className="media list-post border shadow-xl rounded ">
                            <div className="blog-thumb ">
                              <Image
                                src={what_1}
                                className="img-fluid  rounded"
                                width={210}
                                height={310}
                                alt="blog-img"
                              />
                            </div>
                            <div className="media-body pad-tb-20 p-4 ">
                              <div className="top-meta mb-2">
                                <h6 className="margin-bottom-10">
                                  {page.what.logistic_5.title}
                                </h6>
                              </div>
                              <div className="blog-title">
                                <p className="margin-bottom-10">
                                  <p className="blog-name text-[#586772]">
                                    {page.what.logistic_5.description}
                                  </p>
                                </p>
                              </div>
                              <div className="post-meta bottom-meta ">
                                <div className="sermon-link ">
                                  <Link
                                    href={`/${lang}/news/section/10 `}
                                    as={`/${lang}/news/section/10 `}
                                    className="link theme-color underline underline-offset-4"
                                  >
                                    {page.what.logistic_2.button}
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/*Blog Inner Ends*/}
                      </div>

                      {/* Col */}
                    </div>

                    {/* Container */}

                    <div className="flex justify-center items-center pt-20">
                      <h1>{page.what.companyActivity.title}</h1>
                    </div>

                    <div className="grid md:grid-cols-2   ">
                      {/* Col */}

                      <div className="p-3 ">
                        <div className="sermons-thumb relative">
                          <div className="contact-box b-radius-24">
                            <div className="f-box c-page typo-white">
                              <div className="feature-content p-3 h-[450px]">
                                <div className="feature-title">
                                  <h5 className="mb-2">
                                    {page.what.info.section_1.title}
                                  </h5>
                                </div>

                                <ul className="ml-10 list-disc leading-6 text-gray text-[#586772]">
                                  <li>{page.what.info.section_1.des_1}</li>
                                  <li>{page.what.info.section_1.des_2}</li>
                                  <li>{page.what.info.section_1.des_3}</li>
                                  <li>{page.what.info.section_1.des_4}</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 ">
                        <div className="sermons-thumb relative">
                          <div className="contact-box b-radius-24">
                            <div className="f-box c-page typo-white">
                              <div className="feature-content p-3 h-[450px]">
                                <div className="feature-title">
                                  <h5 className="mb-2">
                                    {page.what.info.section_2.title}
                                  </h5>
                                </div>

                                <ul className="ml-10 list-disc leading-6 text-gray text-[#586772]">
                                  <li>{page.what.info.section_2.des_1}</li>
                                  <li>{page.what.info.section_2.des_2}</li>
                                  <li>{page.what.info.section_2.des_3}</li>
                                  <li>{page.what.info.section_2.des_4}</li>
                                  <li>{page.what.info.section_2.des_5}</li>
                                  <li>{page.what.info.section_2.des_6}</li>
                                  <li>{page.what.info.section_2.des_7}</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 ">
                        <div className="sermons-thumb relative">
                          <div className="contact-box b-radius-24">
                            <div className="f-box c-page typo-white">
                              <div className="feature-content p-3 h-[350px]">
                                <div className="feature-title">
                                  <h5 className="mb-2">
                                    {page.what.info.section_3.title}
                                  </h5>
                                </div>

                                <ul className="ml-10 list-disc leading-6 text-gray text-[#586772]">
                                  <li>{page.what.info.section_3.des_1}</li>
                                  <li>{page.what.info.section_3.des_2}</li>
                                  <li>{page.what.info.section_3.des_3}</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 ">
                        <div className="sermons-thumb relative">
                          <div className="contact-box b-radius-24">
                            <div className="f-box c-page typo-white">
                              <div className="feature-content p-3 h-[350px]">
                                <div className="feature-title">
                                  <h5 className="mb-2">
                                    {page.what.info.section_4.title}
                                  </h5>
                                </div>

                                <ul className="ml-10 list-disc leading-6 text-gray text-[#586772]">
                                  <li>{page.what.info.section_4.des_1}</li>
                                  <li>{page.what.info.section_4.des_2}</li>
                                  <li>{page.what.info.section_4.des_3}</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 ">
                        <div className="sermons-thumb relative">
                          <div className="contact-box b-radius-24">
                            <div className="f-box c-page typo-white">
                              <div className="feature-content p-3 h-[350px]">
                                <div className="feature-title">
                                  <h5 className="mb-2">
                                    {page.what.info.section_5.title}
                                  </h5>
                                </div>

                                <ul className="ml-10 list-disc leading-6 text-gray text-[#586772]">
                                  <li>{page.what.info.section_5.des_1}</li>
                                  <li>{page.what.info.section_5.des_2}</li>
                                  <li>{page.what.info.section_5.des_3}</li>
                                  <li>{page.what.info.section_5.des_4}</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Col */}
                      {/* Col */}
                    </div>

                    {/* Blog Main Wrap */}
                  </div>
                  <div className="mt-20">
                    <h2 className=" pb-2 flex  justify-center items-center ">
                      {page.what.success.titie}
                    </h2>
                    <p className=" pb-10  container-fluid grid !max-w-[880px] justify-center items-center">
                      {page.what.success.description}
                    </p>
                  </div>
                  <div className=" mt-20">
                    <h2 className="pb-2 flex justify-center items-center ">
                      {page.what.strategy.title}
                    </h2>
                    <p className=" container-fluid grid !max-w-[880px] justify-center items-center">
                      {page.what.strategy.description}
                    </p>
                  </div>
                  {/* Container */}

                  {/* Blog Section End */}
                </div>
              </div>
            </section>
            {/* <CounterSection />
            <section
              id="feature-section"
              className="feature-section pad-top-50"
            >
              <div className="container">
                <div className="row">
                  <div className="col-lg-4">
                    <AboutBox />
                  </div>
                  <div className="col-lg-4">
                    <AboutBox />
                  </div>
                  <div className="col-lg-4">
                    <AboutBox />
                  </div>
                  <div className="col-lg-12">
                    <AboutBox />
                  </div>
                </div>
              </div>
            </section> */}
          </div>
        </div>
      </div>
    </>
  );
}
