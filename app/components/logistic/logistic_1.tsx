import Image from "next/image";
import AboutImage from "@/public/img/logistic/logistic_1.png";
export default function Logistic_1() {
  return (
    <div className="l-box l-page grid md:grid-cols-1">
      <div className="">
        <div className="feature-title ">
          <h5 className="mb-2 flex justify-center items-center md:justify-start md:items-start">
            ДЭД БҮТЭЦ БА ТЭЭВЭР
          </h5>
        </div>
        <div className="">
          <div className="sm:grid sm:grid-cols-1">
            <div className="lg:flex ">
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
                    Монгол Улсын Засгийн газрын 2013 оны “Нүүрсний экспортыг
                    дэмжих талаар авах зарим арга хэмжээний тухай” 299 дүгээр
                    тогтоолоор Тавантолгой-Гашуунсухайт чиглэлийн 239 км хатуу
                    хучилттай авто замын өмчлөлийг “Эрдэнэс Монгол” ХХК-ийн
                    мэдэлд шилжүүлсэн.
                  </p>
                  <div className="sermon-info mt-2 pb-1">
                    <ul>
                      <li>
                        <span className="title text-justify">
                          Тус авто зам нь хоёр урсгалтай, нэг тэнхлэг дэх голын
                          даралт 18 тн. бүхий хүнд даацын 2000автомашин хоногт
                          явж өнгөрөх зориулалттай ба 186 цэгт ус зайлуулах
                          байгууламж, зам дагуу долоон амрах талбай, түр зогсоол
                          70, шалган нэвтрүүлэх дөрвөн цэгтэй бөгөөд автозамын
                          мeнeжмeнт, ашиглалт, үйлчилгээ, засвар арчлалт,
                          хамгаалалт, байнгын бэлэн байдал, аюулгүй найдвартай
                          үйл ажиллагаа, удирдлага зохион байгуулалтыг “Гашуун
                          сухайт авто зам” ХХК хариуцан ажиллаж байна.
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
  );
}
