import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import "./style.css";
import React from "react";
import TabsComponent from "@/app/components/tabsComponent";
import TitleBanner from "@/app/components/page-title-banner/titleBanner";
import Image from "next/image";
import companies from "@/public/img/companies.png";

type Props = {
  params: { lang: Locale };
  searchParams: { [key: string]: string | string[] | undefined };
};

export default async function Structure(props: Props) {
  const indx = props.searchParams.itemId
    ? (props.searchParams.itemId as any)
    : 0;

  const lang = props.params.lang;
  const { page } = await getDictionary(lang);
  return (
    <div className="page-wrapper">
      <div className="page-wrapper-inner">
        <TitleBanner
          lang={lang}
          title={page["about-structure"].title}
          page={page}
          baseURL={process.env.BACKEND_URL}
        />
        <div className="content-wrapper pad-none">
          <div className="content-inner">
            <section id="section-sermon" className="sermon-section pt-4">
              <div className="container pb-4">
                <Image src={companies} alt={""} className=""></Image>
              </div>
              <TabsComponent
                baseURL={process.env.BACKEND_URL}
                lang={lang}
                indx={indx}
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
