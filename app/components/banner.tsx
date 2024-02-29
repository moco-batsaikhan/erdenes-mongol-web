import bannerImage from "@/public/img/banner.png";
import axios from "axios";
import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";

export default async function Banner({ lang }: { lang: Locale }) {
  const { banner, buttons } = await getDictionary(lang);
  const response = await axios.get(
    `${process.env.BACKEND_URL}/api/newsDetail/5?lang=${lang}&isSpecial=1`
  );
  const bannerData = await axios.get(`${process.env.BACKEND_URL}/api/banner`);
  const data = response.data;
  return (
    <section
      className="bgImage"
      style={{
        background: `url(${bannerData.data.data.imageUrl})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container">
        <div className="">
          <div className="col-9 text-center " style={{ marginTop: "10rem" }}>
            <div className="section-title typo-white mb-0 text-start">
              <span className="sub-title  banner-title text-uppercase">
                {data.news ? banner.title : ""}
              </span>
              <h2 className="section-title text-white margin-top-5 mb-4 text-uppercase">
                {data.news ? data.news.title : ""}
              </h2>
              <p
                style={{
                  color:"rgb(255 255 255 / 74%)",
                  maxWidth: "170ch",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {data.news ? data.news.headLine : ""}
              </p>
            </div>
            <p className="text-start">
              {data.news ? (
                <a href={`${lang}/news/5`} className="btn btn-large btn-transparent mr-auto">
                  {buttons.more}
                </a>
              ) : (
                ""
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
