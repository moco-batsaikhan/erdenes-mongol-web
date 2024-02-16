import Link from "next/link";
import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import LocaleSwitcher from "./locale-switcher";
import axios from "axios";
import Image from "next/image";
import logo from "../../../public/img/logo.png";

export default async function Header({ lang }: { lang: Locale }) {
  const { navigation } = await getDictionary(lang);

  interface ItemType {
    id: number;
    mnName: string;
    cnName: string;
    enName: string;
    clickType: string;
    // Add more properties as needed
  }

  interface subMenuType {
    mnName: string;
    cnName: string;
    enName: string;
    clickType: string;
    link: string;
  }

  const response = await axios.get("http://43.231.114.157/api/menu/header");
  const data = response.data.data;
  async function getSubMenu(id: number) {
    const response = await axios.get(
      `http://43.231.114.157/api/menu/header/${id}`
    );
    const subMenus: subMenuType[] = response.data.data;

    return subMenus.map((element) => {
      return (
        <li className="dropdown">
          <a href={element.link}>{element.mnName}</a>
          {/* <ul className="dropdown-menu child-dropdown-menu">
            <li>
              <a href={element.link}>{element.mnName}</a>
            </li>
          </ul> */}
        </li>
      );
    });
  }
  console.log("=====+>" + data);
  return (
    <header>
      {/*Mobile Header*/}
      {/* <div className="mobile-header bg-white typo-dark">
          <div className="mobile-header-inner">
            <div className="sticky-outer">
              <div className="sticky-head">
                <div className="basic-container clearfix">
                  <ul className="nav mobile-header-items pull-left">
                    <li className="nav-item">
                      <a href="#" className="zmm-toggle img-before">
                        <i className="ti-menu" />
                      </a>
                    </li>
                  </ul>
                  <ul className="nav mobile-header-items pull-center">
                    <li>
                      <a href="index.html" className="img-before">
                        <img
                          src="images/logo-dark.png"
                          className="img-fluid"
                          width={149}
                          height={45}
                          alt="Logo"
                        />
                      </a>
                    </li>
                  </ul>
                  <ul className="nav mobile-header-items pull-right">
                    <li className="nav-item">
                      <a href="#" className="img-before overlay-search-switch">
                        <i className="icon-magnifier icons" />
                      </a>
                    </li>
                  </ul>
                </div>

              </div>

            </div>

          </div>

        </div> */}
      {/* .mobile-header */}
      {/*Header*/}
      <div className="header-inner header-1 ">
        {/*Topbar*/}
        <div className="topbar">
          <div className="basic-container clearfix">
            <ul className="nav topbar-items pull-left">
              <li className="nav-item">
                <ul className="nav header-info">
                  <li>
                    <div className="header-address typo-white"></div>
                  </li>
                </ul>
              </li>
            </ul>
            <ul className="nav topbar-items pull-right">
              <li>
                <LocaleSwitcher />
              </li>
            </ul>
          </div>
        </div>

        {/*Topbar*/}
        {/*Sticky part*/}
        <div className="sticky-outer">
          <div className="sticky-head">
            {/*Navbar*/}
            <nav className="navbar nav-shadow">
              <div className="basic-container clearfix">
                <div className="navbar-inner">
                  {/*Overlay Menu Switch*/}
                  <ul className="nav navbar-items pull-left">
                    <li className="list-item">
                      <a href="index.html" className="logo-general">
                        <Image
                          src={logo}
                          className="img-fluid"
                          width={200}
                          height={50}
                          alt="Logo"
                        />
                      </a>
                      <a href="index.html" className="logo-sticky">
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
                  {/* Menu */}
                  <ul className="nav navbar-items pull-right space-x-5 text-white">
                    {data.map((item: ItemType, index: ItemType) => (
                      <li className="dropdown dropdown-sub">
                        <Link href={``}>{item.mnName}</Link>
                        {item.clickType == "DROPDOWN" ? (
                          <ul className="dropdown-menu">
                            {getSubMenu(item.id)}
                          </ul>
                        ) : null}
                      </li>
                    ))}

                    <li className="list-item">
                      <div className="header-navbar-text-1">
                        <a href="donate-now.html" className="h-donate-btn">
                          Donate
                        </a>
                      </div>
                    </li>
                    {/*List Item End*/}
                  </ul>
                  {/* Menu */}
                </div>
              </div>
            </nav>
          </div>
          {/*sticky-head*/}
        </div>
        {/*sticky-outer*/}
      </div>
    </header>
  );
}
function setError(error: unknown) {
  throw new Error("Function not implemented.");
}
