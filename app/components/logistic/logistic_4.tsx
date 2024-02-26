import Image from "next/image";
import AboutImage from "@/public/img/logistic/logistic_4.png";
export default function Logistic_4() {
  return (
    <div className="l-box l-page grid md:grid-cols-1">
      <div className="">
        <div className="feature-title">
          <h5 className="mb-2 flex justify-center items-center md:justify-start md:items-start">
            Эрчим хүч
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
                    Тавантолгой-Гашуун сухайт чиглэлийн зам дагуу байрлах шалган
                    нэвтрүүлэх цэгүүд нь эрчим хүчний системээс алслагдмал
                    байрладаг тул цахилгааны хэрэглээг дизель генератораар
                    шийдвэрлэж байгаа бөгөөд үүнд их хэмжээний түлш зарцуулдаг.
                  </p>
                  <div className="sermon-info mt-2 pb-1">
                    <ul>
                      <li>
                        <span className="title  text-justify">
                          Энэхүү түлшний зардлыг хэмнэх, байгаль орчинд үзүүлэх
                          сөрөг нөлөөг арилгах үүднээс эхний ээлжинд Шалган
                          нэвтрүүлэх цэг 1 болон 3-ын цахилгаан хэрэгцээг
                          сэргээгдэх эрчим хүчээр хангах төслийн ТЭЗҮ-ийг 2017
                          оны эхний хагаст боловсруулсан баэнэ онд багтаан
                          хэрэгжүүлэхээр ажиллаж байна.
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
