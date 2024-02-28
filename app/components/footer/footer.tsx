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

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/menu/footer?lang=${lang}`
      );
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
            <div className="row">
              <div className="col-lg-7 text-widget">
                <div className="widget-title">
                  <h3 className="title typo-white">{footer.title}</h3>
                </div>
                <div className="widget-text margin-bottom-30">
                  <p>
                  {footer.description}
                  </p>
                </div>
                <div className="social-icons">
                  <a href="#" className="social-fb">
                    <span className="ti-facebook"></span>
                  </a>
                  <a href="#" className="social-twitter">
                    <span className="ti-twitter"></span>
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
