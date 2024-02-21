'use client'
import { Locale } from "@/i18n.config";
import axios from "axios";
import { Key, useEffect, useState } from "react";

export default function SubMenu({
  lang,
  id,
}: {
  lang: Locale;
  id: number;
}) {

  const [data, setData] = useState<any | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${process.env.BACKEND_URL}/api/menu/header/${id}?lang=${lang}`
      );
      setData(response.data.data);
    };

    fetchData();
  }, []);

  return data?.map((item: any, index: Key | null | undefined) => (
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
