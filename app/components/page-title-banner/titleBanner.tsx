import axios from "axios";
import Link from "next/link";
import { Locale } from "@/i18n.config";
import { getDictionary } from "../../../lib/dictionary";

export default async function TitleBanner({
  title,
  lang,
}: {
  title: string;
  lang: Locale;
}) {
  const { navigation } = await getDictionary(lang);
  
  return (
    <>
      <div className="page-title-wrap typo-white">
        <div className="page-title-wrap-inner ">
          <div className="container">
            <div className="row text-center">
              <div className="col-md-12">
                <div className="page-title-inner">
                  <div id="breadcrumb" className="breadcrumb">
                    <Link href={`/${lang}`}>{navigation.home}</Link>
                    <span>{title}</span>
                  </div>
                  <h1 className="page-title mb-0">{title}</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
