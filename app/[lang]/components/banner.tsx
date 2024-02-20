import bannerImage from "@/public/img/banner.png";
import axios from "axios";
import { Locale } from "../../../i18n.config";
import { getDictionary } from "../../../lib/dictionary";

export default async function Banner({ lang }: { lang: Locale }) {
  const { banner, buttons } = await getDictionary(lang);
  const response = await axios.get(
    `http://localhost:3000/api/api/newsDetail/5?lang=${lang}&isSpecial=1`
  );
  const data = response.data;
  return (
    <section
      className="bgImage"
      style={{
        background: `url(${bannerImage.src})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="basic-container">
        <div className="">
          <div className="col-9 text-center " style={{ marginTop: "10rem" }}>
            <div className="section-title typo-white mb-0 text-left">
              <span className="sub-title theme-color text-uppercase">
                {data.news ? banner.title : ""}
              </span>
              <h2 className="section-title text-white margin-top-5 mb-4">
                {data.news ? data.news.title : ""}
              </h2>
              <p
                style={{
                  maxWidth: "170ch",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {data.news ? data.news.headLine : ""}
              </p>
            </div>
            <p className="text-left">
              {data.news ? (
                <a href="#" className="btn btn-primary btn-large mr-auto">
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
