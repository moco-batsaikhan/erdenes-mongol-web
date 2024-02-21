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

const whitePaths = ["/mn", "/cn", "/en"];

export default function Header({
  lang,
  baseURL,
}: {
  lang: Locale;
  baseURL: string | undefined;
}) {
  const [data, setData] = useState<headerItem[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/menu/header?lang=${lang}`
      );
      setData(response.data.data);
    };

    fetchData();
  }, [lang, baseURL]);
  // const data = response.data.data;
  const pathname = usePathname();

  return (
    <div>
      <header>
        <div className="header-inner header-1 header-absolute">
          <div className="topbar" style={{ backgroundColor: "#00424266" }}>
            <div className="basic-container clearfix">
              <ul className="nav topbar-items pull-right">
                <li>
                  <LocaleSwitcher />
                </li>
              </ul>
            </div>
          </div>
          <div className="sticky-outer">
            <div className="sticky-head">
              <nav className="navbar nav-shadow">
                <div className="basic-container clearfix">
                  <div className="navbar-inner">
                    <ul className="nav navbar-items pull-left">
                      <li className="list-item">
                        <a href="/" className="logo-general">
                          <Image
                            src={logo}
                            className="img-fluid"
                            width={200}
                            height={50}
                            alt="Logo"
                          />
                        </a>
                      </li>
                    </ul>
                    {data ? (
                      <ul className="nav navbar-items pull-right space-x-5 text-white">
                        {data.map(
                          (item: any, index: Key | null | undefined) => (
                            <li
                              key={index}
                              className={
                                "dropdown " +
                                (item.clickType == "DROPDOWN"
                                  ? "dropdown-sub"
                                  : "")
                              }
                              style={{}}
                            >
                              <Link
                                style={
                                  whitePaths.includes(pathname)
                                    ? { color: "white" }
                                    : { color: "black" }
                                }
                                href={
                                  item.clickType == "LINK"
                                    ? item.link
                                    : item.clickType == "THUMBNAIL"
                                    ? `/news/section-sidebar?newsTypeId=${item.newsTypeId}`
                                    : item.clickType == "REDIRECT"
                                    ? `/news/section?newsId=${item.newsId}`
                                    : ""
                                }
                              >
                                {item.name}
                              </Link>
                              {item.clickType == "DROPDOWN" ? (
                                <ul className="dropdown-menu">
                                  <SubMenu lang={lang} id={item.id} baseURL={baseURL}></SubMenu>
                                </ul>
                              ) : null}
                            </li>
                          )
                        )}
                      </ul>
                    ) : (
                      <p className="text-dark"></p>
                    )}
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
