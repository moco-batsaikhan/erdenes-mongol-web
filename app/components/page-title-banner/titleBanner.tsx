"use client";
import axios from "axios";
import Link from "next/link";
import { Locale } from "@/i18n.config";
import { useEffect, useState } from "react";


export default function TitleBanner({
  title,
  lang,
  page,
  baseURL
}: {
  title: string;
  lang: Locale;
  page: any;
  baseURL: string | undefined
}) {

  const [data, setData] = useState<any | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/web-config`
      );
      setData(response.data.data);
    };

    fetchData();
  }, []);


  function capitalizeFirstWord(input: string): string {
    if (!input) return ''; // Return empty string if input is empty
    const words = input.split(' '); // Split the input into words
    const firstWord = words[0]; // Get the first word
    const capitalizedFirstWord = firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase(); // Capitalize first letter of first word and lowercase the rest
    const restOfSentence = words.slice(1).map(word => word.toLowerCase()).join(' '); 
    return capitalizedFirstWord + ' ' + restOfSentence; 
  }
  return (
    <>
      <div className="page-title-wrap typo-white">
        <div className="page-title-wrap-inner " style={data?.coverImage ? {backgroundImage: `url(${data?.coverImage})`} : {}}>
          <div className="container">
            <div className="row text-center">
              <div className="col-md-12">
                <div className="page-title-inner">
                  {/* <div id="breadcrumb" className="breadcrumb text-uppercase">
                    <Link href={`/${lang}`}>{page.home.navigation.home}</Link>
                    <span>{title}</span>
                  </div> */}
                  <h1 className="page-title mb-0">{capitalizeFirstWord(title)}</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
