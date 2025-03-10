"use client";
import { Key, useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Locale } from "@/i18n.config";
import "./footer.css";

interface footerItem {
  id: number;
  name: string;
  type: string;
  clickType: string;
  active: boolean;
  link: string;
  newsTypeId: number;
  newsId: number;
}

export default function Footer({
  lang,
  footer,
  buttons,
  baseURL,
}: {
  lang: Locale;
  baseURL: string | undefined;
  footer: any;
  buttons: any;
}) {
  const [data, setData] = useState<footerItem[] | null>(null);
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/menu/footer?lang=${lang}`
      );

      const config = await axios.get(`${baseURL}/api/web-config?lang=${lang}`);
      setConfig(config.data.data);
      setData(response.data.data);
    };
    fetchData();
  }, [lang, baseURL]);

  return (
    <footer id="footer" className="footer footer-1 footer-bg-img">
      <div className="footer-widgets">
        <div className="footer-middle-wrap">
          <div className="color-overlay"></div>
          <div className="container">
            <div className="row footer-container-gap">
              <div className="col-lg-6 text-widget">
                <div className="widget-title">
                  <h3 className="title typo-white">{footer.title}</h3>
                </div>
                <div className="widget-text margin-bottom-30">
                <div className="team-exp-text m-4" dangerouslySetInnerHTML={{ __html: config?.footerText }} />
                </div>
                <div className="social-icons">
                  <a
                    href="https://www.facebook.com/erdenesmongolcompany"
                    className="social-fb"
                    target="_blank"
                  >
                    <span className="ti-facebook"></span>
                  </a>
                  <a
                    href="https://twitter.com/ErdenesMon_LLC"
                    className="social-twitter"
                    target="_blank"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="52"
                      height="70"
                      viewBox="5 0 48 50"
                    >
                      <path
                        fill="#212121"
                        fillRule="evenodd"
                        d="M38,42H10c-2.209,0-4-1.791-4-4V10c0-2.209,1.791-4,4-4h28	c2.209,0,4,1.791,4,4v28C42,40.209,40.209,42,38,42z"
                        clipRule="evenodd"
                      ></path>
                      <path
                        fill="#fff"
                        d="M34.257,34h-6.437L13.829,14h6.437L34.257,34z M28.587,32.304h2.563L19.499,15.696h-2.563 L28.587,32.304z"
                      ></path>
                      <polygon
                        fill="#fff"
                        points="15.866,34 23.069,25.656 22.127,24.407 13.823,34"
                      ></polygon>
                      <polygon
                        fill="#fff"
                        points="24.45,21.721 25.355,23.01 33.136,14 31.136,14"
                      ></polygon>
                    </svg>
                  </a>
                  <a
                    href="https://www.youtube.com/@ErdenesMongolLLC"
                    className="social-youtube"
                    target="_blank"
                  >
                    <span className="ti-youtube"></span>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/erdenes-mongol"
                    className="social-linkedin"
                    target="_blank"
                  >
                    <span className="ti-linkedin"></span>
                  </a>
                </div>
              </div>
              <div className="col-lg-5 text-widget">
                <div className="widget-title">
                  <h3 className="title typo-white">{footer.links}</h3>
                </div>
                <div className="menu-quick-links">
                  {data ? (
                    <ul className="menu">
                      {data.map((item: any, index: Key | null | undefined) => (
                        <li
                          key={index}
                          className={
                            "menu-item dropdown " +
                            (item.clickType == "DROPDOWN" ? "dropdown-sub" : "")
                          }
                          style={{}}
                        >
                          <Link
                            href={
                              item.clickType == "LINK"
                                ? `/${lang}${item.link}`
                                : item.clickType == "THUMBNAIL" &&
                                  item.newsTypeId !== undefined
                                ? `/${lang}/news/section-sidebar/${item.newsTypeId}?title=${item.name}`
                                : item.clickType == "REDIRECT"
                                ? `/${lang}/news/${item.newsId}`
                                : ""
                            }
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-dark"></p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <div className="footer-bottom-wrap pad-tb-20 typo-white">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <ul className="footer-bottom-items float-left">
                  <li className="nav-item">
                    <div className="nav-item-inner">
                      {footer.copyRight.replace(
                        "yyyy",
                        new Date().getFullYear()
                      )}
                      .
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
