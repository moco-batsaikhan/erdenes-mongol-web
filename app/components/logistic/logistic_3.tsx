import Image from "next/image";
import AboutImage from "@/public/img/logistic/logistic_3.png";
export default function Logistic_3() {
  return (
    <div className="l-box l-page grid md:grid-cols-1">
      <div className="">
        <div className="feature-title">
          <h5 className="mb-2 flex justify-center items-center md:justify-start md:items-start">
            Тээвэрлэлт:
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
                    Тус авто замаар тээвэрлэлт хийх нүүрсний хэмжээ нь олон
                    улсын зах зээл дээрх нүүрсний үнэ болон эрэлт нийлүүлэлттэй
                    шууд холбоотой байдаг. 2014 онд 6.5 сая тонн, 2015 онд 5.3
                    сая тонн нүүрс тээвэрлэлт хийгдсэн бол 2016 оны 2 дугаар
                    хагасаас нүүрсний эрэлт нэмэгдэж тухайн жилд 14.9 сая тонн
                    нүүрс тээвэрлэсэн. 2017 оны 7 дугаар сарын байдлаар 14.4 сая
                    тонн нүүрс тээвэрлээд байна.
                  </p>
                  <div className="sermon-info mt-2 pb-1">
                    <ul>
                      <li>
                        <span className="title">
                          *Тээвэрлэлт хийсэн нүүрсний хэмжээг он тус бүрээр
                          доорх хүснэгтээр болон графикаар харуулав.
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
