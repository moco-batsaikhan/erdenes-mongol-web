import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import React, { Key } from "react";
import TitleBanner from "@/app/components/page-title-banner/titleBanner";
import Search from "@/app/components/search-form/search";
import Sidebar from "@/app/components/sidebar/sidebar";
import NewsBox from "@/app/components/news-box/newsBox";
import axios from "axios";
import Loader from "@/app/components/Loader/Loader";

export default async function Section({
  params: { lang, newsTypeId },
}: {
  params: { lang: Locale; newsTypeId: string };
}) {
  const { page } = await getDictionary(lang);

  const res = await axios.get(
    `${process.env.BACKEND_URL}/api/news/${newsTypeId}`
  );
  const data: any = res.data.data;

  if (!data) {
    return (
      <div className="page-wrapper">
        <div className="row">
          <div className="col-md-12">
            <Loader />;
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <TitleBanner lang={lang} title={page.about.title} />
          <div className="content-inner">
            <div className="content-wrapper pad-none">
              <div className="content-inner">
                <section
                  id="blog-section"
                  className="blog-section pad-bottom-70"
                >
                  <div className="container">
                    <div className="blog-main-wrap blog-grid masonry-grid-default">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="row">
                            {data.map(
                              (item: any, index: Key | null | undefined) => (
                                <div className="col-md-4" key={index}>
                                  <div
                                    className="isotope-grid zoom-gallery"
                                    data-gutter="30"
                                  >
                                    <NewsBox
                                      item={{
                                        createdAt: `${item.createdDate}`,
                                        mnTitle: `${item.title}`,
                                        id: `${item.id}`,
                                        mnHeadline: `${item.headLine}`,
                                        image: `${item.imageUrl}`,
                                      }}
                                      lang={lang}
                                    />
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
