import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import TitleBanner from "@/app/components/page-title-banner/titleBanner";

import { WhatInfoData, WhatInfoDataList } from "../what-we-do/data";
import WhatWeDo from "../../components/what-we-do/what-we-do";
import WhatWeDo_2 from "../../components/what-we-do/what-we-do-2";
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
          <TitleBanner lang={lang} title="Бид юу хийдэг вэ?" />
          <div className="content-inner">
            <section id="" className="">
              <div className="content-wrapper pad-none">
                <div className="content-inner">
                  {/* Blog Section */}

                  <div className="container">
                    <div className="containers  justify-center items-center">
                      <p className="  container-fluid grid !max-w-[850px]  ">
                        "Эрдэнэс Монгол" ХХК нь 2007 онд байгуулагдаж, уул
                        уурхайн стратегийн ач холбогдол бүхий “Эрдэнэс Оюу
                        Толгой” ХХК, “Эрдэнэс Таван толгой” ХК, “Багануур” ХК,
                        “Шивээ Овоо” ХК болон бусад охин компаниудад төрийн
                        төлөөллийг хэрэгжүүлэн ажиллаж байна.
                      </p>
                      <p className="pb-10  container-fluid grid !max-w-[850px] ">
                        Монгол Улсын байгалийн нөөцийг үр ашигтай ашиглаж, уул
                        уурхай, дэд бүтэц, эрчим хүчний салбарт урт хугацааны
                        хөрөнгө оруулалт хийх, бизнесийн үнэ цэнийг нэмэгдүүлж,
                        хувьцаа эзэмшигч иргэдэд бодит үр ашгийг хүртээх, эдийн
                        засгийн тогтвортой өсөлтийг хангах үндэсний хөрөнгө
                        оруулалтын компани болох нь “Эрдэнэс Монгол” компанийн
                        эрхэм зорилго юм.
                      </p>
                    </div>
                    {/* Blog Main Wrap */}

                    <div className="row">
                      {/* Col */}
                      {/* Col */}
                      {WhatInfoData?.map((item: any, index: any) => (
                        <div
                          className="
                            col-6"
                        >
                          <WhatWeDo
                            title={item.title}
                            image={item.image}
                            description={item.description}
                            button={item.button}
                          />
                        </div>
                      ))}
                      {/* Col */}
                    </div>

                    {/* Container */}
                    <section
                      id="contact-section"
                      className="contact-section pad-bottom-none"
                    >
                      <div className="flex justify-center items-center py-5">
                        <h1>КОМПАНИЙН ҮЙЛ АЖИЛЛАГААНЫ ЧИГЛЭЛ</h1>
                      </div>

                      <div className=" container row py-2  ">
                        {/* Col */}
                        <div className="p-5">
                          {WhatInfoDataList?.map((item: any, index) => (
                            <WhatWeDo_2 name={item.name} des={item.des} />
                          ))}
                        </div>

                        {/* Col */}
                        {/* Col */}
                      </div>
                    </section>

                    {/* Blog Main Wrap */}
                  </div>
                  <div className="mt-20">
                    <h2 className=" pb-2 flex  justify-center items-center ">
                      АМЖИЛТЫН ХӨТӨЧ
                    </h2>
                    <p className=" pb-10  container-fluid grid !max-w-[880px] justify-center items-center">
                      Бид хөрөнгө оруулалт болон санхүүгийн өндөр мэдлэгтэй,
                      мэргэжилдээ чадварлаг, шилдэг хүний нөөцийг бүрдүүлэх
                      замаар зорилгодоо хүрэх болно.
                    </p>
                  </div>
                  <div className=" mt-20">
                    <h2 className="pb-2 flex  justify-center items-center ">
                      ХӨРӨНГӨ ОРУУЛАЛТЫН СТРАТЕГИ
                    </h2>
                    <p className=" container-fluid grid !max-w-[880px] justify-center items-center">
                      Тэргүүлэх технологи, дэлхийд хүлээн зөвшөөрөгдсөн
                      стандартын дагуу чанартай, урт хугацааны хөрөнгө оруулалт
                      хийнэ. Нөөцийг ухаалгаар удирдаж, санхүүгийн найдвартай эх
                      үүсвэрийг бий болгож, өсөлтийг хангана. Охин болон
                      бүрэлдэхүүн компаниудын өрсөлдөх чадварыг нэмэгдүүлэх цогц
                      удирдлагын системийг нэвтрүүлж хөгжүүлнэ.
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
