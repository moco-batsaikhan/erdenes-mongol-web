
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React, { Key } from 'react';
import TitleBanner from '@/app/components/page-title-banner/titleBanner'
import NewsBox from '@/app/components/news-box/newsBox'
import axios from 'axios';
import Loader from '@/app/components/Loader/Loader';
import "./style.css"
import Pagination from '@/app/components/pagination/pagination';



type Props = {
  params: { lang: Locale, newsTypeId: string },
  searchParams: { [key: string]: string | string[] | undefined },
}


export default async function SectionSidebar(props: Props) {
  const newsTypeId = props.params.newsTypeId;
  const lang = props.params.lang;
  const currentPage = props.searchParams.page ? props.searchParams.page as any : 1;
  const title = props.searchParams.title ? props.searchParams.title as any : "Мэдээ мэдээлэл"
  const { buttons } = await getDictionary(lang)

  const res = await axios.get(`${process.env.BACKEND_URL}/api/news/${newsTypeId}?lang=${lang}&page=${currentPage}`);
  const data: any = res.data.data;
  const PageSize = Math.ceil(res.data.count / res.data.pagesize);

  if (!data) {
    return (
      <div className="page-wrapper">
        <div className="row">
          <div className="col-md-12">
            <Loader />
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <TitleBanner lang={lang} title={title} />
          <div className="content-inner">
            <div className="content-wrapper pad-none">
              <div className="content-inner">
                <section id="blog-section" className="blog-section pad-bottom-70">
                  <div className="container">
                    <div className="blog-main-wrap blog-grid masonry-grid-default">
                      <div className="">
                        <div className="row">
                          {data.map((item: any, index: Key | null | undefined) => (
                            <div className="col-md-4" key={index}>
                              <div className="isotope-grid zoom-gallery" data-gutter="30">
                                <NewsBox item={{
                                  createdAt: `${item.createdDate}`,
                                  mnTitle: `${item.title}`,
                                  id: `${item.id}`,
                                  mnHeadline: `${item.headLine}`,
                                  image: `${item.imageUrl}`
                                }} lang={lang} buttons={buttons} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Pagination currentPage={currentPage} totalPages={PageSize} buttons={buttons} />
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}