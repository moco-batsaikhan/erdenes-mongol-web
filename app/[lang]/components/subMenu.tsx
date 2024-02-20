import { Locale } from "@/i18n.config";
import axios from "axios";
import { Key } from "react";

export default async function SubMenu({
  lang,
  id,
}: {
  lang: Locale;
  id: number;
}) {
  const response = await axios.get(
    `http://localhost:3000/api/api/menu/header/${id}?lang=${lang}`
  );
  const subMenus: any = response.data.data;

  return subMenus.map((item: any, index: Key | null | undefined) => (
    <li key={index} className="">
      <a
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
      </a>
    </li>
  ));
}
