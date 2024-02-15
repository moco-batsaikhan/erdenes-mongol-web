import Link from "next/link";
import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import LocaleSwitcher from "./locale-switcher";
import { useEffect, useState } from "react";
import axios from "axios";
import "../main-styles/color-styles.css";
import "../main-styles/style.css";
import Image from "next/image";
import logo from "../../../public/img/logo.png";

export default async function Header({ lang }: { lang: Locale }) {
  const { navigation } = await getDictionary(lang);

  interface ItemType {
    mnName: string;
    cnName: string;
    enName: string;
    // Add more properties as needed
  }

  const response = await axios.get("http://43.231.114.157/api/menu/header");
  const data = response.data.data;
  console.log("=====+>" + data);
  return (
    <header className="py-6">
      <nav className="container flex items-center justify-between">
        <ul className="flex gap-x-8">
          <li>
            <Link href={`/${lang}`}>{navigation.home}</Link>
          </li>
          <li>
            <Link href={`/${lang}/about/about-company`}>
              {navigation.about}
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/contact`}>{navigation.contact}</Link>
          </li>
        </ul>
        <LocaleSwitcher />
      </nav>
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
        <div className="header-inner header-1 header-absolute">
          {/*Topbar*/}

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
                    <ul className="nav navbar-items pull-right">
                      <li className="list-item">
                        <ul className="  nav navbar-main menu-white ">
                          <li className="  flex space-x-5 font-mono ">
                            {data.map((item: ItemType, index: ItemType) => (
                              <Link href={`/${lang}`}>{item.mnName}</Link>
                            ))}
                          </li>
                        </ul>
                      </li>
                      {/*List Item End*/}
                      {/*List Item*/}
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
    </header>
  );
}
function setError(error: unknown) {
  throw new Error("Function not implemented.");
}
