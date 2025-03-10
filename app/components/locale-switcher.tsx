"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

import { i18n } from "@/i18n.config";

const LocaleDisplay: any = {
  en: "ENG",
  mn: "MNG",
  cn: "CHN",
};

const whitePaths = ["/mn", "/cn", "/en"];

export default function LocaleSwitcher({langTextColor}:{langTextColor: string | undefined,}) {
  const pathName = usePathname();

  const redirectedPathName = (locale: string) => {
    if (!pathName) return "/";
    const segments = pathName.split("/");
    segments[1] = locale;
    return segments.join("/");
  };

  return (
    <ul className="d-flex ">
      
      {i18n.locales.map((locale) => {
        return (
          
          <li className="mx-2" key={locale}>
            <Link
              href={redirectedPathName(locale)}
              className="rounded-md border-right  px-2"
              style={ pathName == `/${locale}`
                ? { color: "#D99029" }
                : { color: langTextColor || "black" }}
            >
              {LocaleDisplay[locale]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
