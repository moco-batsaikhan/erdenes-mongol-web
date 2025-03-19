"use client";
import Link from "next/link";
import { Locale } from "@/i18n.config";
import LocaleSwitcher from "./locale-switcher";
import axios from "axios";
import Image from "next/image";
import logo from "@/public/img/Logo.png";
import { Key, useEffect, useState } from "react";
import SubMenu from "./subMenu";
import { usePathname } from "next/navigation";
import Loader from "./Loader/Loader";
import isoBlueLogo from '@/public/img/ISO-blue.png';
import isoWhiteLogo from '@/public/img/ISO-white.png';


interface headerItem {
  id: number;
  name: string;
  type: string;
  clickType: string;
  active: boolean;
  link: string;
  newsTypeId: number;
  newsId: number;
}

interface MainData {
  backgroundColor: string;
  textColor: string;
  topbarBackgroundColor: string;
  langTextColor: string;
}

const whitePaths = ["/mn", "/cn", "/en"];

export default function Header({
  lang,
  baseURL,
}: {
  lang: Locale;
  baseURL: string | undefined;
}) {
  const [data, setData] = useState<headerItem[] | null>(null);
  const [showBar, setShowBar] = useState(false);
  const [subNav, setSubNav] = useState<any>(null);
  const [bannerData, setBanner] = useState<any>(null);
  const [mainData, setmainData] = useState<MainData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/menu/header?lang=${lang}`
      );
      setData(response.data.data);
      const bannerData = await axios.get(`${baseURL}/api/banner?lang=${lang}`);

      setBanner(bannerData.data.data);

      const res = await axios.get(`${baseURL}/api/web-config?lang=${lang}`);
      setmainData(res.data.data);
    };

    fetchData();
  }, [lang, baseURL, usePathname()]);
  const pathname = usePathname();

  return (
    <div>
      <header>
        <div className={`header-inner header-1 ${whitePaths.includes(pathname) ? 'header-absolute' : 'header-static'}`}>
          <div
            className="topbar"
            style={
              whitePaths.includes(pathname)
                ? { display: "block" }
                : { backgroundColor: "none" }
            }
          >
            <div className="container clearfix">
              <ul className="nav topbar-items pull-right">
                
                <li>
                  <LocaleSwitcher langTextColor={mainData?.langTextColor}/>
                </li>
              </ul>
            </div>
          </div>
          <div
            className="sticky-outer"
            style={
              whitePaths.includes(pathname)
                ? mainData?.backgroundColor
                  ? { backgroundColor: `${mainData?.backgroundColor}` }
                  : { backgroundColor: "none" }
                : mainData?.topbarBackgroundColor? { backgroundColor: `${mainData?.topbarBackgroundColor}` } : { backgroundColor: "none" }
            }
          >
            <div className="sticky-head">
              <nav className="navbar nav-shadow">
                <div className="basic-container clearfix">
                  <div className="navbar-inner">
                    <ul className="nav navbar-items pull-left">
                      <li className="list-item">
                        <a href={`/${lang}`} className="logo-general">
                          {bannerData?.icon ? (
                            <img
                              src={bannerData.icon}
                              className="img-fluid"
                              width={220}
                              height={70}
                              alt="Logo"
                            />
                          ) : (
                            <Image
                              src={logo}
                              className="img-fluid"
                              width={200}
                              height={50}
                              alt="Logo"
                            />
                          )}
                        </a>
                      </li>
                      <li className="list-item">
                        <Image src={whitePaths.includes(pathname)? isoWhiteLogo: isoBlueLogo} alt="iso-logo" width={65} height={65}/>
                      </li>
                    </ul>
                    <ul
                      className="nav d-md-block navbar-items pull-right  text-white "
                      style={{ display: "none" }}
                    >
                      {data?.map((item: any, index: Key | null | undefined) => (
                        <li
                          key={index}
                          className={
                            "dropdown mx-2 " +
                            (item.clickType == "DROPDOWN" ? "dropdown-sub" : "")
                          }
                          style={{}}
                        >
                          <Link
                            style={
                              whitePaths.includes(pathname)
                                ? mainData?.textColor
                                  ? { color: `${mainData?.textColor}` }
                                  : { color: "white" }
                                : { color: "black" }
                            }
                            target={item.clickType == "LINK" && item.link.includes("https") ? "_blank" : ""}
                            href={
                              item.clickType == "LINK"
                                ? item.link.includes("https")
                                  ? `${item.link}`
                                  : `/${lang}${item.link}`
                                : item.clickType == "THUMBNAIL" &&
                                  item.newsTypeId !== undefined
                                ? `/${lang}/news/section-sidebar/${
                                    item.newsTypeId
                                  }?title=${encodeURIComponent(item.name)}`
                                : item.clickType == "REDIRECT"
                                ? `/${lang}/news/${item.newsId}`
                                : ""
                            }
                          >
                            {item.name}
                          </Link>
                          {item.clickType == "DROPDOWN" ? (
                            <ul className="dropdown-menu">
                              <SubMenu
                                lang={lang}
                                id={item.id}
                                baseURL={baseURL}
                              ></SubMenu>
                            </ul>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                    <ul className="nav d-md-none navbar-items pull-right mx-4  text-white ">
                      <li>
                        <a
                          href="#"
                          className="zmm-toggle img-before"
                          style={
                            whitePaths.includes(pathname)
                              ? { color: "white" }
                              : { color: "black" }
                          }
                          onClick={() => {
                            setShowBar((oldVal) => !oldVal);
                          }}
                        >
                          <i className="ti-menu"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </nav>
            </div>
          </div>
          <div
            className="zmm-wrapper"
            style={showBar == true ? { left: "0" } : { left: "-100%" }}
          >
            <a
              href="#"
              className="zmm-close close"
              onClick={() => {
                setShowBar((oldVal) => !oldVal);
              }}
            ></a>
            <div className="zmm-inner bg-white typo-dark mt-3">
              <div className="zmm-main-nav">
                <ul className="navbar-main text-dark theme-mobile-menu">
                  {data?.map((item: any, index: Key | null | undefined) => (
                    <li
                      key={index}
                      className={
                        "dropdown " +
                        (item.clickType == "DROPDOWN" ? "dropdown-sub" : "")
                      }
                      onClick={() => {
                        if (subNav == index) {
                          setSubNav(null);
                        } else {
                          setSubNav(index);
                        }
                      }}
                      style={{}}
                    >
                      <Link
                        target={item.clickType == "LINK" && item.link.includes("https") ? "_blank" : ""}
                        href={
                          item.clickType == "LINK"
                            ? item.link.includes("https")
                              ? `${item.link}`
                              : `/${lang}${item.link}`
                            : item.clickType == "THUMBNAIL" &&
                              item.newsTypeId !== undefined
                            ? `/${lang}/news/section-sidebar/${
                                item.newsTypeId
                              }?title=${encodeURIComponent(item.name)}`
                            : item.clickType == "REDIRECT"
                            ? `/${lang}/news/${item.newsId}`
                            : ""
                        }
                        onClick={() => {
                          if (item.clickType != "DROPDOWN") {
                            setShowBar((oldVal) => !oldVal);
                          }
                        }}
                        data-toggle="collapse"
                        data-target={`#collapseExample${index}`}
                        aria-expanded="false"
                        aria-controls={`collapseExample${index}`}
                      >
                        {item.name}
                      </Link>
                      {item.clickType == "DROPDOWN" ? (
                        <>
                          <ul
                            className={`sub-menus ${
                              subNav == index ? " show " : ""
                            }`}
                            id={`collapseExample${index}`}
                          >
                            <SubMenu
                              lang={lang}
                              id={item.id}
                              baseURL={baseURL}
                            ></SubMenu>
                          </ul>
                          <span className="zmm-dropdown-toggle ti-angle-down"></span>
                        </>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="search-form-wrapper margin-top-30"></div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
