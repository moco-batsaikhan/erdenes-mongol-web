import Image from "next/image";
import AboutImage from "../../../public/img/logistic/logistic_2.png";
export default function Logistic_2() {
  return (
    <div className="l-box l-page grid md:grid-cols-1">
      <div className="">
        <div className="feature-title">
          <h5 className="mb-2  flex justify-center items-center md:justify-start md:items-start">
            Зам засвар, арчлалт, шуурхай бэлэн байдал:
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
                <div className="sermon-details">
                  <p className="text-justify">
                    Жил бүр тухайн жилийн санхүүгийн нөхцөл байдлаас хамааран
                    төсөв гаргаж авто замын бэлэн байдлыг хангасаар ирсэн.
                    2014-2016 онд нүүрсний зах зээлийн үнэ унаж, замын орлого
                    буурснаар зам засварын ажилд төсөвлөсөн хөрөнгө нь үүссэн
                    эвдрэлүүдийг засварлахад хүрэлцэхгүй, санхүүжилт дутуу
                    хийгдэж байсан.
                  </p>
                  <div className="sermon-info mt-2 pb-1">
                    <ul>
                      <li>
                        <span className="title text-justify">
                          2016 оны 2-р улирлаас эхлэн нүүрсний зах зээл сэргэж,
                          тээвэрлэлт өссөнтэй холбоотойгоор 2017 оны зам
                          засварын ажлын төсвийг нэмсний зэрэгцээ богино
                          хугацаанд чанартай хийлгэх үүднээс 4 компаниар зэрэг
                          гүйцэтгүүлж байна. Мөн зам арчлалтын 2 компани,
                          тусгаарлах зурвас, тэмдэг тэмдэглэгээ хийх 1
                          компанитай хамтран ажиллаж байна.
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
