import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import "./style.css";
import React, { Key } from "react";
import axios from "axios";
import TitleBanner from "@/app/components/page-title-banner/titleBanner";
import Loader from "@/app/components/Loader/Loader";

export default async function AboutTeam({
  params: { lang },
}: {
  params: { lang: Locale };
}) {

  // const [isClicked, setIsClicked] = useState(false);
  // console.log("clicked" + isClicked);

  const { page } = await getDictionary(lang);
  // ${process.env.BACKEND_URL}
  const res = await axios.get(`http://localhost:8000/api/employees/list/1?lang=${lang}`);
  const data: any = res.data.data;

  return (
    <>
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <TitleBanner lang={lang} title={page["about-team"].title} />

          <div className="content-wrapper pad-none">
            <div className="content-inner">
              <section
                id="team-section"
                className="team-section pad-top-120 pad-bottom-70"
              >
                <h2 className="screen-reader-text">Team</h2>
                <div className="container">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="team-main-wrapper team-grid team-style-1">
                        <div className="row">
                          {data ? (
                            data.map(
                              (item: any, index: Key | null | undefined) => (
                                <div key={index} className="col-md-10 d-flex">
                                  <div className="team-inner mb-5 col-md-5" id={"image" + index}>
                                    <div className="team-thumb mb-0 relative">
                                      <div className="team-overlay"></div>
                                      <img
                                        src={item.image}
                                        className="img-fluid thumb w-100"
                                        width="480"
                                        height="485"
                                        alt="team-img"
                                      />
                                      <div className="team-overlay-details top-left-overlay typo-white text-center">
                                        <div className="social-icons">
                                          {item.facebook ?
                                            <a href={item.facebook}>
                                              <span className="ti-facebook"></span>
                                            </a>
                                            : ""}
                                          {item.twitter ?
                                            <a href={item.twitter}>
                                              <span className="ti-twitter"></span>
                                            </a>
                                            : ""}
                                          {item.email ?
                                            <a href={item.email}>
                                              <span className="ti-email"></span>
                                            </a>
                                            : ""}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="about-team-details pad-20" style={{ display: "none" }}>
                                      <div className="team-name">
                                        <h3 className="mb-0"
                                        //  onClick={() => {
                                        //   setIsClicked((oldVal) => !oldVal);
                                        // }}
                                        >{item.name}</h3>
                                      </div>
                                      <div className="team-designation">
                                        <p className="mb-0">{item.division}</p>
                                      </div>
                                    </div>

                                  </div>
                                  <div className="col-md-7" style={{ display: "block" }} id={"detailExp" + index}>
                                    <div className="px-4">
                                      <div className="team-name">
                                        <h3 className="mb-0"  
                                        // onClick={() => {
                                        //   setIsClicked((oldVal) => !oldVal);
                                        // }}
                                        >{item.name}</h3>
                                      </div>
                                      <div className="team-designation">
                                        <p className="mb-0">{item.division}</p>
                                      </div>
                                      <div style={{ overflow: 'scroll', height: "auto" }}>
                                        <h3>Ажлын туршлага:</h3>
                                        <div>
                                          1991-1997: ШУАкадемийн харъяа ШУСМТөв, Эрдэм шинжилгээний дэд ажилтан, ажилтан, <br />
                                          1997-2000: МУИС-ийн харъяа Эдийн засгийн хүрээлэн, Эрдэм шинжилгээний ажилтан,<br />
                                          2000-2009: Санхүү, эдийн засгийн яам, Эдийн засгийн нэгдсэн бодлого төлөвлөлтийн газар, Мэргэжилтэн, Ахлах мэргэжилтэн,<br />
                                          2009-2012: НХХЯам, Газрын дарга, Төрийн нарийн бичгийн дарга,<br />
                                          2014-2017: Хүний хөгжил судалгаа, сургалтын төв ТББ, Гүйцэтгэх захирал,<br />
                                          2017-2018: Эрдэнэс Тавантолгой ХК, ТУЗ-ийн нарийн бичгийн дарга,<br />
                                          2019 оноос одоог хүртэл: ЗГХЭГ, Ахлах референт, Газрын дарга
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )
                            )
                          ) : (
                            <Loader />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
