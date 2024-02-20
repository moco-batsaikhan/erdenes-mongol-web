import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import TitleBanner from "../../components/page-title-banner/titleBanner";
import Image from "next/image";
import AboutImage from "../../../../public/img/about.png";
import AboutImage2 from "../../../../public/img/about-2.png";
import Cover from "../../../../public/img/cover.png";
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
          <TitleBanner lang={lang} bgImage={Cover} title={page.about.title} />
          <div className="content-inner">
            <section
              id="section-about"
              className="section-about pad-bottom-none"
            >
              <div className="content-wrapper pad-none">
                <div className="content-inner">
                  {/* Blog Section */}
                  <section
                    id="blog-section"
                    className="blog-section pad-bottom-70"
                  >
                    <div className="container">
                      <div className="containers  justify-center items-center">
                        <p className="pb-10  container-fluid grid !max-w-[880px] ">
                          "Эрдэнэс Монгол" ХХК нь 2007 онд байгуулагдаж, уул
                          уурхайн стратегийн ач холбогдол бүхий “Эрдэнэс Оюу
                          Толгой” ХХК, “Эрдэнэс Таван толгой” ХК, “Багануур” ХК,
                          “Шивээ Овоо” ХК болон бусад охин компаниудад төрийн
                          төлөөллийг хэрэгжүүлэн ажиллаж байна.
                        </p>
                        <p className="pb-10  container-fluid grid !max-w-[880px] ">
                          Монгол Улсын байгалийн нөөцийг үр ашигтай ашиглаж, уул
                          уурхай, дэд бүтэц, эрчим хүчний салбарт урт хугацааны
                          хөрөнгө оруулалт хийх, бизнесийн үнэ цэнийг
                          нэмэгдүүлж, хувьцаа эзэмшигч иргэдэд бодит үр ашгийг
                          хүртээх, эдийн засгийн тогтвортой өсөлтийг хангах
                          үндэсний хөрөнгө оруулалтын компани болох нь “Эрдэнэс
                          Монгол” компанийн эрхэм зорилго юм.
                        </p>
                      </div>
                      {/* Blog Main Wrap */}
                      <section id="section-sermon" className="sermon-section">
                        <div className="row">
                          {/* Col */}
                          <div className="col-md-6 ">
                            <div className="sermons-thumb relative contact-box">
                              <div className="media sermon-inner  margin-bottom-40 pad-tb-none relative">
                                {/*Sermon Thumb*/}
                                <div className="sermon-thumb ">
                                  <Image
                                    src={AboutImage}
                                    className="img-fluid"
                                    alt="sermon-img"
                                    width={160}
                                    height={260}
                                  />
                                </div>
                                <div className="media-body pad-tb-20">
                                  <div className="sermon-details">
                                    <div className="sermon-title">
                                      <h4 className="margin-bottom-10">
                                        <a
                                          href="sermon-details.html"
                                          className="sermon-name"
                                        >
                                          ЛОЖИСТИК
                                        </a>
                                      </h4>
                                    </div>
                                    <div className="sermon-info mt-2 pb-1">
                                      <ul>
                                        <li>
                                          <span className="title">
                                            Монгол Улсын Засгийн газрын 2013 оны
                                            “Нүүрсний экспортыг дэмжих талаар
                                            авах зарим арга хэмжээний тухай” 299
                                            дүгээр...
                                          </span>{" "}
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="post-meta bottom-meta margin-top-20">
                                    <div className="sermon-link">
                                      <a
                                        target="_blank"
                                        href="/what-we-do/logistic"
                                        className="link theme-color"
                                      >
                                        Read More
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* Col */}
                          {/* Col */}
                          <div className="col-md-6 ">
                            <div className="sermons-thumb relative contact-box">
                              <div className="media sermon-inner  margin-bottom-40 pad-tb-none relative">
                                {/*Sermon Thumb*/}
                                <div className="sermon-thumb ">
                                  <Image
                                    src={AboutImage}
                                    className="img-fluid"
                                    alt="sermon-img"
                                    width={160}
                                    height={260}
                                  />
                                </div>
                                <div className="media-body pad-tb-20">
                                  <div className="sermon-details">
                                    <div className="sermon-title">
                                      <h4 className="margin-bottom-10">
                                        <a
                                          href="sermon-details.html"
                                          className="sermon-name"
                                        >
                                          ЛОЖИСТИК
                                        </a>
                                      </h4>
                                    </div>
                                    <div className="sermon-info mt-2 pb-1">
                                      <ul>
                                        <li>
                                          <span className="title">
                                            Монгол Улсын Засгийн газрын 2013 оны
                                            “Нүүрсний экспортыг дэмжих талаар
                                            авах зарим арга хэмжээний тухай” 299
                                            дүгээр...
                                          </span>{" "}
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="post-meta bottom-meta margin-top-20">
                                    <div className="sermon-link">
                                      <a
                                        target="_blank"
                                        href="sermon-details.html"
                                        className="link theme-color"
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

                        {/* Container */}
                        <section
                          id="contact-section"
                          className="contact-section pad-bottom-none"
                        >
                          <div className="flex justify-center items-center py-5">
                            <h1>КОМПАНИЙН ҮЙЛ АЖИЛЛАГААНЫ ЧИГЛЭЛ</h1>
                          </div>

                          <div className="row py-2 ">
                            {/* Col */}
                            <div className="col-md-6 pt-5">
                              <div className="sermons-thumb  relative ">
                                <div className="contact-box b-radius-24">
                                  <div className="f-box c-page typo-white">
                                    <div className="feature-icon margin-bottom-10">
                                      <i className="ti-email"></i>
                                    </div>
                                    <div className="feature-content">
                                      <div className="feature-title">
                                        <h5 className="mb-2">
                                          Төрийн төлөөллийг хэрэгжүүлэх талаар:
                                        </h5>
                                      </div>
                                      <ul>
                                        <li>
                                          Стратегийн ач холбогдол бүхий ашигт
                                          малтмалын ордыг төрийн эзэмшлийн
                                          хувьцаа эзэмших эрх эдлэх
                                        </li>
                                        <li>
                                          Төрийн эзэмшлийн хувьцааны ногдол
                                          ашиг, хувьцаа борлуулсны орлого
                                        </li>
                                        <li>
                                          Стратегийн ач холбогдол бүхий ашигт
                                          малтмалын ордыг ашиглах урьдчилгааны
                                          орлогыг төвлөрүүлэх
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            {/* Col */}
                            {/* Col */}
                            <div className="col-md-6 pt-5">
                              <div className="sermons-thumb relative">
                                <div className="contact-box b-radius-24">
                                  <div className="f-box c-page typo-white">
                                    <div className="feature-icon margin-bottom-10">
                                      <i className="ti-email"></i>
                                    </div>
                                    <div className="feature-content">
                                      <div className="feature-title">
                                        <h5 className="mb-2">
                                          Төрийн төлөөллийг хэрэгжүүлэх талаар:
                                        </h5>
                                      </div>
                                      <ul>
                                        <li>
                                          Стратегийн ач холбогдол бүхий ашигт
                                          малтмалын ордыг төрийн эзэмшлийн
                                          хувьцаа эзэмших эрх эдлэх
                                        </li>
                                        <li>Second item</li>
                                        <li>Third item</li>
                                      </ul>

                                      <a href="mailto:info@zegen.com">
                                        info@zegen.com
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </section>
                      </section>

                      {/* Blog Main Wrap */}
                    </div>
                    <div className="">
                      <h2 className="pb-10 flex  justify-center items-center ">
                        АМЖИЛТЫН ХӨТӨЧ
                      </h2>
                      <p className=" pb-10  container-fluid grid !max-w-[880px] justify-center items-center">
                        Бид хөрөнгө оруулалт болон санхүүгийн өндөр мэдлэгтэй,
                        мэргэжилдээ чадварлаг, шилдэг хүний нөөцийг бүрдүүлэх
                        замаар зорилгодоо хүрэх болно.
                      </p>
                    </div>
                    <div className="">
                      <h2 className="pb-10 flex  justify-center items-center ">
                        ХӨРӨНГӨ ОРУУЛАЛТЫН СТРАТЕГИ
                      </h2>
                      <p className=" container-fluid grid !max-w-[880px] justify-center items-center">
                        Тэргүүлэх технологи, дэлхийд хүлээн зөвшөөрөгдсөн
                        стандартын дагуу чанартай, урт хугацааны хөрөнгө
                        оруулалт хийнэ. Нөөцийг ухаалгаар удирдаж, санхүүгийн
                        найдвартай эх үүсвэрийг бий болгож, өсөлтийг хангана.
                        Охин болон бүрэлдэхүүн компаниудын өрсөлдөх чадварыг
                        нэмэгдүүлэх цогц удирдлагын системийг нэвтрүүлж
                        хөгжүүлнэ.
                      </p>
                    </div>
                    {/* Container */}
                  </section>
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
