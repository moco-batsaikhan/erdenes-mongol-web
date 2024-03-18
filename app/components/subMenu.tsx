"use client";
import { Locale } from "@/i18n.config";
import axios from "axios";
import { Key, useEffect, useState } from "react";

export default function SubMenu({
  lang,
  id,
  baseURL,
}: {
  lang: Locale;
  id: number;
  baseURL: string | undefined;
}) {
  const [data, setData] = useState<any | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/menu/header/${id}?lang=${lang}`
      );
      setData(response.data.data);
    };

    fetchData();
  }, [id, lang, baseURL]);

  return data?.map((item: any, index: Key | null | undefined) => (
    <li key={index} className="">
      <a
       target={item.clickType == "LINK" && item.link.includes("https") ? "_blank" : ""}
        href={
          item.clickType == "LINK"
            ? item.link.includes("https") ? `${item.link}` : `/${lang}${item.link}`
            : item.clickType == "THUMBNAIL"
              ? `/${lang}/news/section-sidebar/${item.newsTypeId}?title=${encodeURIComponent(item.name)}`
              : item.clickType == "REDIRECT"
                ? `/${lang}/news/${item.newsId}`
                : ""
        }
      >
        {item.name}
      </a>
    </li>
  ));
}
