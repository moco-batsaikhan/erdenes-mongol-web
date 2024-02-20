import banner from "@/public/img/banner.png";
import axios from "axios";
import { Locale } from "../../../i18n.config";

export default async function Banner({ lang }: { lang: Locale }) {
  const response = await axios.get(
    `http://localhost:3000/api/api/newsDetail/5?lang=${lang}&isSpecial=1`
  );
  const data = response.data;
  return (
    <section
      className="bgImage"
      style={{
        background: `url(${banner.src})`,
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
                ОНЦЛОХ МЭДЭЭ
              </span>
              <h2 className="section-title text-white margin-top-5 mb-4">
                {data.news.title}
              </h2>
              <p
                style={{
                  maxWidth: "170ch",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {data.news.headLine}
              </p>
            </div>
            <p className="text-left">
              <a href="#" className="btn btn-primary btn-large mr-auto">
                Дэлгэрэнгүй
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
